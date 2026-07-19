import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { jwtVerify } from "jose";

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured in environment variables.");
  }
  return new TextEncoder().encode(secret);
};

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get("token");

    if (!tokenCookie || !tokenCookie.value) {
      return NextResponse.json(
        { error: "Unauthorized. Session token is missing." },
        { status: 401 }
      );
    }

    // Verify token
    let decoded;
    try {
      const { payload } = await jwtVerify(tokenCookie.value, getJwtSecret());
      decoded = payload as { userId: string; email: string; role: string };
    } catch (err) {
      return NextResponse.json(
        { error: "Unauthorized. Session token is invalid." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { 
      name, 
      phone, 
      rollNumber, 
      department, 
      batch, 
      branch,
      cgpa,
      semester,
      skills,
      company, 
      designation, 
      location, 
      about, 
      education, 
      experience 
    } = body;

    // Perform database updates
    const updatedUser = await prisma.$transaction(async (tx: any) => {
      // 1. Update basic user details
      const user = await tx.user.update({
        where: { id: decoded.userId },
        data: { 
          name,
          phone: phone !== undefined ? phone : undefined,
          rollNumber: rollNumber !== undefined ? rollNumber : undefined,
        },
      });

      // 2. Update role-specific profile details
      if (decoded.role === "alumni") {
        await tx.alumniProfile.update({
          where: { userId: decoded.userId },
          data: {
            department,
            batch,
            company,
            designation,
            location,
            about,
            education: education ? JSON.parse(JSON.stringify(education)) : undefined,
            experience: experience ? JSON.parse(JSON.stringify(experience)) : undefined,
            skills: Array.isArray(skills) ? skills : undefined,
          },
        });
      } else if (decoded.role === "student") {
        await tx.studentProfile.update({
          where: { userId: decoded.userId },
          data: {
            department: department !== undefined ? department : undefined,
            batch: batch !== undefined ? batch : undefined,
            branch: branch !== undefined ? branch : undefined,
            cgpa: cgpa !== undefined ? cgpa : undefined,
            semester: semester !== undefined ? semester : undefined,
            location: location !== undefined ? location : undefined,
            about: about !== undefined ? about : undefined,
            skills: Array.isArray(skills) ? skills : undefined,
            education: education ? JSON.parse(JSON.stringify(education)) : undefined,
            experience: experience ? JSON.parse(JSON.stringify(experience)) : undefined,
          },
        });
      } else if (decoded.role === "tnp") {
        await tx.tnpProfile.update({
          where: { userId: decoded.userId },
          data: {
            organization: company !== undefined ? company : undefined,
            position: designation !== undefined ? designation : undefined,
            location: location !== undefined ? location : undefined,
            about: about !== undefined ? about : undefined,
          },
        });
      } else if (decoded.role === "hod") {
        await tx.hodProfile.update({
          where: { userId: decoded.userId },
          data: {
            department: department !== undefined ? department : undefined,
            location: location !== undefined ? location : undefined,
            about: about !== undefined ? about : undefined,
          },
        });
      } else if (decoded.role === "recruiter") {
        await tx.recruiterProfile.update({
          where: { userId: decoded.userId },
          data: {
            company: company !== undefined ? company : undefined,
            location: location !== undefined ? location : undefined,
            about: about !== undefined ? about : undefined,
          },
        });
      }

      return user;
    });

    return NextResponse.json({ message: "Profile updated successfully", user: updatedUser });
  } catch (error: any) {
    console.error("Profile Setup API Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
