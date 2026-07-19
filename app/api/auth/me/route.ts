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
        { error: "Unauthorized. Session token is invalid or expired." },
        { status: 401 }
      );
    }

    // Fetch user and include profile based on role
    const includeQuery: any = {};
    if (decoded.role === "student") {
      includeQuery.studentProfile = true;
    } else if (decoded.role === "alumni") {
      includeQuery.alumniProfile = true;
    } else if (decoded.role === "tnp") {
      includeQuery.tnpProfile = true;
    } else if (decoded.role === "hod") {
      includeQuery.hodProfile = true;
    } else if (decoded.role === "recruiter") {
      includeQuery.recruiterProfile = true;
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: includeQuery,
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found in registry." },
        { status: 404 }
      );
    }

    // Exclude password hash
    const { password: _, ...userWithoutPassword } = user;
    return NextResponse.json(userWithoutPassword);
  } catch (error: any) {
    console.error("Auth Me Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
