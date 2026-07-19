import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { jwtVerify } from "jose";
import { DUMMY_JOBS } from "@/lib/constants/jobs";
import { createNotification } from "@/lib/notifications";

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured in environment variables.");
  }
  return new TextEncoder().encode(secret);
};

// GET: Returns list of all jobs, combining mock defaults and PostgreSQL referrals
export async function GET() {
  try {
    const dbReferrals = await prisma.referral.findMany({
      include: {
        postedBy: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Map DB referrals to the JobListing structure
    const mappedReferrals = dbReferrals.map((ref) => ({
      id: `db-${ref.id}`,
      title: ref.title,
      company: ref.company,
      location: ref.location,
      workMode: ref.workMode,
      postedById: ref.postedById,
      postedBy: {
        name: ref.postedBy.name,
        role: ref.postedBy.role === "recruiter" ? "Recruiter" as const : ref.postedBy.role === "tnp" ? "TnP Cell" as const : "Alumni" as const,
        batch: (ref.postedBy as any).alumniProfile?.batch || "2020",
      },
      postedAt: "Just now",
      skills: ref.skills,
      package: ref.package,
      type: ref.type,
      matchScore: 90,
      description: ref.description,
    }));

    return NextResponse.json([...mappedReferrals, ...DUMMY_JOBS]);
  } catch (error: any) {
    console.error("GET Jobs API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}

// POST: Add a new referral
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

    if (decoded.role !== "alumni" && decoded.role !== "recruiter" && decoded.role !== "tnp") {
      return NextResponse.json(
        { error: "Only alumni, recruiters, or TnP coordinators can post opportunities." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { title, company, location, workMode, package: pkg, type, skills, description } = body;

    if (!title || !company || !location || !workMode || !pkg || !type) {
      return NextResponse.json(
        { error: "Missing required job listing fields." },
        { status: 400 }
      );
    }

    // Create the referral record
    const newReferral = await prisma.referral.create({
      data: {
        title,
        company,
        location,
        workMode,
        package: pkg,
        type,
        skills: Array.isArray(skills) ? skills : [],
        description,
        postedById: decoded.userId,
      },
    });

    // Notify all students
    try {
      const poster = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: { name: true },
      });
      const students = await prisma.user.findMany({
        where: { role: "student" },
        select: { id: true },
      });
      if (students.length > 0) {
        await prisma.notification.createMany({
          data: students.map((s) => ({
            userId: s.id,
            type: "jobs",
            text: `New job drive at ${company} (${title}) posted by ${poster?.name || "Alumni"}.`,
            actionUrl: "/jobs",
          })),
        });
      }
    } catch (err) {
      console.error("Error creating job notifications:", err);
    }

    return NextResponse.json(newReferral, { status: 201 });
  } catch (error: any) {
    console.error("POST Job Referral Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
