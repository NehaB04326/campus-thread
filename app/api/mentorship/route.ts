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

// GET: Retrieve incoming requests and active connections for the logged-in user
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

    if (decoded.role === "alumni") {
      // Fetch incoming requests and active connections for this mentor
      const connections = await prisma.mentorship.findMany({
        where: { mentorId: decoded.userId },
        include: {
          student: {
            include: {
              studentProfile: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      return NextResponse.json(connections);
    } else if (decoded.role === "student") {
      // Fetch requests sent by this student
      const requests = await prisma.mentorship.findMany({
        where: { studentId: decoded.userId },
        include: {
          mentor: {
            include: {
              alumniProfile: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      return NextResponse.json(requests);
    }

    return NextResponse.json([]);
  } catch (error: any) {
    console.error("GET Mentorship Connections Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch mentorship data" },
      { status: 500 }
    );
  }
}

// POST: Create or Update Mentorship Request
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

    if (decoded.role === "alumni") {
      // Alumni action: Accept or Decline a request
      const { mentorshipId, action } = body; // action is 'Accepted' or 'Declined'

      if (!mentorshipId || !action || !["Accepted", "Declined"].includes(action)) {
        return NextResponse.json(
          { error: "Invalid parameters. Require mentorshipId and action ('Accepted'/'Declined')" },
          { status: 400 }
        );
      }

      const updated = await prisma.mentorship.update({
        where: { id: mentorshipId },
        data: { status: action },
      });

      // Notify the student
      const mentor = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: { name: true },
      });
      const text = action === "Accepted"
        ? `Mentor ${mentor?.name || "An Alumni"} has accepted your mentorship request!`
        : `Mentor ${mentor?.name || "An Alumni"} has declined your mentorship request.`;
      await createNotification(updated.studentId, "connections", text, "/mentorship");

      return NextResponse.json(updated);
    } else if (decoded.role === "student") {
      // Student action: Request a mentor
      const { mentorId, type, message } = body;

      if (!mentorId || !type) {
        return NextResponse.json(
          { error: "Missing required fields (mentorId, type)" },
          { status: 400 }
        );
      }

      // Check if connection already exists
      const existing = await prisma.mentorship.findFirst({
        where: {
          studentId: decoded.userId,
          mentorId,
          status: "Pending",
        },
      });

      if (existing) {
        return NextResponse.json(
          { error: "A pending request already exists for this mentor." },
          { status: 400 }
        );
      }

      const newRequest = await prisma.mentorship.create({
        data: {
          studentId: decoded.userId,
          mentorId,
          type,
          message,
        },
      });

      // Notify the mentor
      const student = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: { name: true },
      });
      await createNotification(
        mentorId,
        "connections",
        `${student?.name || "A Student"} requested you as a mentor.`,
        "/mentees"
      );

      return NextResponse.json(newRequest, { status: 201 });
    }

    return NextResponse.json({ error: "Method not allowed for this role" }, { status: 403 });
  } catch (error: any) {
    console.error("POST Mentorship Action Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
