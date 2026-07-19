import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { jwtVerify } from "jose";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured in environment variables.");
  }
  return new TextEncoder().encode(secret);
};

// POST /api/profile/resume
// Uploads and saves the actual resume file to public/resumes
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
      decoded = payload as { userId: string; role: string };
    } catch (err) {
      return NextResponse.json(
        { error: "Unauthorized. Session token is invalid." },
        { status: 401 }
      );
    }

    if (decoded.role !== "student") {
      return NextResponse.json(
        { error: "Forbidden. Only students can upload resumes." },
        { status: 403 }
      );
    }

    // Parse the multipart form data
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file was uploaded." },
        { status: 400 }
      );
    }

    // Read the file buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Ensure the output directory exists
    const uploadDir = join(process.cwd(), "public", "resumes");
    try {
      await mkdir(uploadDir, { recursive: true });
    } catch (err) {
      // Directory might already exist
    }

    // Save the file with its original name
    const filePath = join(uploadDir, file.name);
    await writeFile(filePath, buffer);

    // Update the student profile with the resume name & current date
    const updatedProfile = await prisma.studentProfile.update({
      where: { userId: decoded.userId },
      data: {
        resumeName: file.name,
        resumeDate: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        resumeVerified: false, // Reset verification status upon new upload
      },
    });

    return NextResponse.json(updatedProfile);
  } catch (error: any) {
    console.error("POST Resume Upload Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload resume file" },
      { status: 500 }
    );
  }
}
