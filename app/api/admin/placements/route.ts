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

// GET: Fetch recent placement events
export async function GET() {
  try {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get("token");

    if (!tokenCookie || !tokenCookie.value) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
      await jwtVerify(tokenCookie.value, getJwtSecret());
    } catch (err) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const placements = await prisma.placementEvent.findMany({
      orderBy: {
        createdAt: "desc",
      },
      take: 20, // Keep last 20 events for the live ticker
    });

    return NextResponse.json(placements);
  } catch (error: any) {
    console.error("GET Placements Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve placements" },
      { status: 500 }
    );
  }
}

// POST: Feed a new placement event
export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get("token");

    if (!tokenCookie || !tokenCookie.value) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let decoded;
    try {
      const { payload } = await jwtVerify(tokenCookie.value, getJwtSecret());
      decoded = payload as { userId: string; role: string };
    } catch (err) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Only allow tnp or hod to post placement broadcasts
    if (decoded.role !== "tnp" && decoded.role !== "hod") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const { studentName, rollNumber, department, company, packageLpa, status } = body;

    if (!studentName || !department || !company || !packageLpa) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const newEvent = await prisma.placementEvent.create({
      data: {
        studentName,
        rollNumber: rollNumber || null,
        department,
        company,
        packageLpa: parseFloat(packageLpa),
        status: status || "Placed",
      },
    });

    return NextResponse.json(newEvent, { status: 201 });
  } catch (error: any) {
    console.error("POST Placement Event Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create placement event" },
      { status: 500 }
    );
  }
}
