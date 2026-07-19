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
    const { email, password, role } = body;

    if (!email || !password || !role) {
      return NextResponse.json(
        { error: "Missing required fields (email, password, role)" },
        { status: 400 }
      );
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email credentials or user not found." },
        { status: 401 }
      );
    }

    // Verify role matches
    if (user.role.toLowerCase() !== role.toLowerCase()) {
      return NextResponse.json(
        { error: `This account is registered as a ${user.role}. You cannot sign in as a ${role}.` },
        { status: 400 }
      );
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "Invalid password. Please check your credentials." },
        { status: 401 }
      );
    }

    // Generate JWT token
    const token = await new SignJWT({
      userId: user.id,
      email: user.email,
      role: user.role,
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

    // Fetch user with their profile details
    const includeQuery: any = {};
    if (user.role === "student") {
      includeQuery.studentProfile = true;
    } else if (user.role === "alumni") {
      includeQuery.alumniProfile = true;
    } else if (user.role === "tnp") {
      includeQuery.tnpProfile = true;
    } else if (user.role === "hod") {
      includeQuery.hodProfile = true;
    } else if (user.role === "recruiter") {
      includeQuery.recruiterProfile = true;
    }

    const userWithProfile = await prisma.user.findUnique({
      where: { id: user.id },
      include: includeQuery,
    });

    if (!userWithProfile) {
      return NextResponse.json(
        { error: "Failed to load user profile." },
        { status: 500 }
      );
    }

    // Return authenticated user (exclude password hash)
    const { password: _, ...userWithoutPassword } = userWithProfile;
    return NextResponse.json(userWithoutPassword);
  } catch (error: any) {
    console.error("Login Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
