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

// GET: Fetch slots
export async function GET(req: Request) {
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

    const { searchParams } = new URL(req.url);
    const mentorId = searchParams.get("mentorId");
    const bookedById = searchParams.get("bookedById");

    // 1. If a specific mentorId is requested (e.g., student checking mentor's available slots)
    if (mentorId) {
      const slots = await prisma.mentorSlot.findMany({
        where: {
          mentorId,
          status: "Available",
        },
        orderBy: { dateTime: "asc" },
      });
      return NextResponse.json(slots);
    }

    // 2. If a specific bookedById is requested (e.g. tracking bookings)
    if (bookedById) {
      const slots = await prisma.mentorSlot.findMany({
        where: { bookedById },
        include: {
          mentor: {
            select: { name: true, email: true, avatar: true },
          },
        },
        orderBy: { dateTime: "asc" },
      });
      return NextResponse.json(slots);
    }

    // 3. Otherwise return based on the logged-in user's role
    if (decoded.role === "alumni") {
      // Return slots created by this mentor
      const slots = await prisma.mentorSlot.findMany({
        where: { mentorId: decoded.userId },
        include: {
          bookedBy: {
            select: {
              name: true,
              email: true,
              phone: true,
              rollNumber: true,
            },
          },
        },
        orderBy: { dateTime: "asc" },
      });
      return NextResponse.json(slots);
    } else {
      // For students: return slots booked by this student
      const slots = await prisma.mentorSlot.findMany({
        where: { bookedById: decoded.userId },
        include: {
          mentor: {
            select: { name: true, email: true, avatar: true },
          },
        },
        orderBy: { dateTime: "asc" },
      });
      return NextResponse.json(slots);
    }
  } catch (error: any) {
    console.error("GET Mentorship Slots API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve slots" },
      { status: 500 }
    );
  }
}

// POST: Create availability slots (Alumni only)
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

    if (decoded.role !== "alumni") {
      return NextResponse.json(
        { error: "Forbidden: Only alumni can host mentorship slots." },
        { status: 403 }
      );
    }

    const { dateTime, duration, notes } = await req.json();

    if (!dateTime) {
      return NextResponse.json(
        { error: "Date and time is required." },
        { status: 400 }
      );
    }

    const newSlot = await prisma.mentorSlot.create({
      data: {
        mentorId: decoded.userId,
        dateTime: new Date(dateTime),
        duration: duration ? parseInt(duration) : 30,
        notes: notes || null,
        status: "Available",
      },
    });

    return NextResponse.json(newSlot, { status: 201 });
  } catch (error: any) {
    console.error("POST Mentorship Slots API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create slot" },
      { status: 500 }
    );
  }
}

// PUT: Book a slot (Student only)
export async function PUT(req: Request) {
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

    if (decoded.role !== "student") {
      return NextResponse.json(
        { error: "Forbidden: Only students can book mentorship slots." },
        { status: 403 }
      );
    }

    const { slotId, notes } = await req.json();

    if (!slotId) {
      return NextResponse.json(
        { error: "Slot ID is required." },
        { status: 400 }
      );
    }

    // If slotId is a generated mock slot, create and book it on the fly
    if (slotId.startsWith("mock-")) {
      const parts = slotId.split("-");
      const mentorId = parts[1] || "fallback-mentor";
      const timestamp = parseInt(parts[2] || Date.now().toString());

      let targetMentorId = mentorId;
      const mentorUser = await prisma.user.findFirst({
        where: { id: mentorId, role: "alumni" }
      });

      if (!mentorUser) {
        const fallbackAlumni = await prisma.user.findFirst({
          where: { role: "alumni" }
        });
        if (fallbackAlumni) {
          targetMentorId = fallbackAlumni.id;
        } else {
          return NextResponse.json(
            { error: "No active alumni registered in database to link the booking." },
            { status: 400 }
          );
        }
      }

      const newSlot = await prisma.mentorSlot.create({
        data: {
          mentorId: targetMentorId,
          dateTime: new Date(timestamp),
          duration: 30,
          notes: notes ? `${notes} (Mock Session)` : "Mock Interview Prep",
          status: "Booked",
          bookedById: decoded.userId,
        }
      });
      return NextResponse.json(newSlot);
    }

    // Check if slot is available
    const slot = await prisma.mentorSlot.findUnique({
      where: { id: slotId },
    });

    if (!slot) {
      return NextResponse.json({ error: "Slot not found." }, { status: 404 });
    }

    if (slot.status !== "Available") {
      return NextResponse.json(
        { error: "This slot is already booked." },
        { status: 400 }
      );
    }

    // Book slot
    const updatedSlot = await prisma.mentorSlot.update({
      where: { id: slotId },
      data: {
        status: "Booked",
        bookedById: decoded.userId,
        notes: notes || slot.notes,
      },
    });

    return NextResponse.json(updatedSlot);
  } catch (error: any) {
    console.error("PUT Mentorship Slots API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to book slot" },
      { status: 500 }
    );
  }
}

// DELETE: Cancel booking or delete slot
export async function DELETE(req: Request) {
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

    const { searchParams } = new URL(req.url);
    const slotId = searchParams.get("slotId");

    if (!slotId) {
      return NextResponse.json(
        { error: "Slot ID is required." },
        { status: 400 }
      );
    }

    const slot = await prisma.mentorSlot.findUnique({
      where: { id: slotId },
    });

    if (!slot) {
      return NextResponse.json({ error: "Slot not found." }, { status: 404 });
    }

    if (decoded.role === "alumni") {
      // Alumni can delete slot completely
      if (slot.mentorId !== decoded.userId) {
        return NextResponse.json(
          { error: "Forbidden: You do not own this slot." },
          { status: 403 }
        );
      }
      await prisma.mentorSlot.delete({
        where: { id: slotId },
      });
      return NextResponse.json({ message: "Slot deleted successfully." });
    } else if (decoded.role === "student") {
      // Student can cancel booking (sets back to Available)
      if (slot.bookedById !== decoded.userId) {
        return NextResponse.json(
          { error: "Forbidden: You did not book this slot." },
          { status: 403 }
        );
      }
      const updatedSlot = await prisma.mentorSlot.update({
        where: { id: slotId },
        data: {
          status: "Available",
          bookedById: null,
        },
      });
      return NextResponse.json(updatedSlot);
    }

    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  } catch (error: any) {
    console.error("DELETE Mentorship Slots API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to cancel/delete slot" },
      { status: 500 }
    );
  }
}
