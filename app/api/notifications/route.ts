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

// GET /api/notifications
// Retrieves notifications for the logged-in user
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

    const notifications = await prisma.notification.findMany({
      where: { userId: decoded.userId },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(notifications);
  } catch (error: any) {
    console.error("GET Notifications Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch notifications" },
      { status: 500 }
    );
  }
}

// PUT /api/notifications
// Marks all or specific notifications as read for the logged-in user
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

    let notificationIds: string[] | undefined;
    try {
      const body = await req.json();
      notificationIds = body?.notificationIds;
    } catch {
      // Body might be empty/null, which is fine (means mark all read)
    }

    await prisma.notification.updateMany({
      where: {
        userId: decoded.userId,
        ...(notificationIds ? { id: { in: notificationIds } } : {}),
      },
      data: { isUnread: false },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("PUT Notifications Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update notifications" },
      { status: 500 }
    );
  }
}
