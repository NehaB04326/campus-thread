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

// GET /api/notifications/unread-count
// Returns count of unread notifications for current user
export async function GET() {
  try {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get("token");

    if (!tokenCookie || !tokenCookie.value) {
      return NextResponse.json({ count: 0 });
    }

    // Verify token
    let decoded;
    try {
      const { payload } = await jwtVerify(tokenCookie.value, getJwtSecret());
      decoded = payload as { userId: string };
    } catch {
      return NextResponse.json({ count: 0 });
    }

    const count = await prisma.notification.count({
      where: {
        userId: decoded.userId,
        isUnread: true,
      },
    });

    return NextResponse.json({ count });
  } catch (error) {
    console.error("GET Unread Notifications Count Error:", error);
    return NextResponse.json({ count: 0 });
  }
}
