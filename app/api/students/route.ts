import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { jwtVerify } from "jose";
import { createNotification } from "@/lib/notifications";

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured in environment variables.");
  }
  return new TextEncoder().encode(secret);
};

export async function GET() {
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

    // Allow TnP Cell, HOD, and Recruiter to fetch the candidate registry
    const allowedRoles = ["tnp", "hod", "recruiter"];
    if (!allowedRoles.includes(decoded.role)) {
      return NextResponse.json(
        { error: "Forbidden. Access is restricted to recruiters, HODs, or TnP cell." },
        { status: 403 }
      );
    }

    // Query database for all students
    const students = await prisma.user.findMany({
      where: { role: "student" },
      include: {
        studentProfile: true,
      },
      orderBy: {
        name: "asc"
      }
    });

    // Strip password hashes
    const sanitizedStudents = students.map(({ password: _, ...rest }) => rest);

    return NextResponse.json(sanitizedStudents);
  } catch (error: any) {
    console.error("GET Students Registry API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch student registry." },
      { status: 500 }
    );
  }
}

// PUT: Verify or Reject a student's resume
export async function PUT(req: Request) {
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

    // Only allow TnP Cell and HOD to verify profiles
    const allowedRoles = ["tnp", "hod"];
    if (!allowedRoles.includes(decoded.role)) {
      return NextResponse.json(
        { error: "Forbidden. Access is restricted to HOD or TnP Cell." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { studentId, resumeVerified } = body;

    if (!studentId || resumeVerified === undefined) {
      return NextResponse.json(
        { error: "Missing required fields (studentId, resumeVerified)" },
        { status: 400 }
      );
    }

    // Update the student profile's verification status
    const updatedProfile = await prisma.studentProfile.update({
      where: { userId: studentId },
      data: {
        resumeVerified: !!resumeVerified,
      },
    });

    // Notify the student about verification update
    const text = resumeVerified
      ? "Your resume has been successfully verified by the T&P Cell!"
      : "Your resume verification status was updated/flagged by the T&P Cell.";
    await createNotification(studentId, "system", text, "/profile");

    return NextResponse.json(updatedProfile);
  } catch (error: any) {
    console.error("PUT Verify Student Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update verification status." },
      { status: 500 }
    );
  }
}

