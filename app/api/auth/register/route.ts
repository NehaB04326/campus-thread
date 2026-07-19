import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured in environment variables.");
  }
  return new TextEncoder().encode(secret);
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password, phone, rollNumber, role } = body;

    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, password, role)" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "A user with this email address already exists." },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user and profile in transaction
    const newUser = await prisma.$transaction(async (tx: any) => {
      const user = await tx.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          phone,
          rollNumber,
          role,
        },
      });

      // Initialize empty/default profile depending on role
      if (role === "student") {
        await tx.studentProfile.create({
          data: {
            userId: user.id,
            cgpa: "8.5", // default template
            semester: "6th",
            branch: "B.Tech CSE",
            isEligible: true,
            skills: ["React", "TypeScript", "Tailwind CSS"],
          },
        });
      } else if (role === "alumni") {
        await tx.alumniProfile.create({
          data: {
            userId: user.id,
            isMentor: true,
            skills: ["System Design", "Backend Development"],
          },
        });
      } else if (role === "tnp") {
        await tx.tnpProfile.create({
          data: {
            userId: user.id,
            position: "TnP Coordinator",
            organization: "Placement Cell",
          },
        });
      } else if (role === "hod") {
        await tx.hodProfile.create({
          data: {
            userId: user.id,
            department: "Computer Science",
          },
        });
      } else if (role === "recruiter") {
        await tx.recruiterProfile.create({
          data: {
            userId: user.id,
            company: "Company Partner",
          },
        });
      }

      return user;
    });

    // Generate JWT token
    const token = await new SignJWT({
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("30d")
      .sign(getJwtSecret());

    // Set secure HttpOnly cookie
    const cookieStore = await cookies();
    cookieStore.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60, // 30 days
      path: "/",
    });

    // Fetch registered user with profiles included
    const includeQuery: any = {};
    if (newUser.role === "student") {
      includeQuery.studentProfile = true;
    } else if (newUser.role === "alumni") {
      includeQuery.alumniProfile = true;
    } else if (newUser.role === "tnp") {
      includeQuery.tnpProfile = true;
    } else if (newUser.role === "hod") {
      includeQuery.hodProfile = true;
    } else if (newUser.role === "recruiter") {
      includeQuery.recruiterProfile = true;
    }

    const userWithProfile = await prisma.user.findUnique({
      where: { id: newUser.id },
      include: includeQuery,
    });

    if (!userWithProfile) {
      return NextResponse.json(
        { error: "Failed to load user profile." },
        { status: 500 }
      );
    }

    // Return created user (exclude password hash)
    const { password: _, ...userWithoutPassword } = userWithProfile;
    return NextResponse.json(userWithoutPassword, { status: 201 });
  } catch (error: any) {
    console.error("Register Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
