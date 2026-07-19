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

// GET: Fetch conversations list OR message history with a specific contact
export async function GET(req: Request) {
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

    const { searchParams } = new URL(req.url);
    const chatUserId = searchParams.get("userId");

    if (chatUserId) {
      // 1. Fetch message history between me and the selected contact
      const messages = await prisma.message.findMany({
        where: {
          OR: [
            { senderId: decoded.userId, receiverId: chatUserId },
            { senderId: chatUserId, receiverId: decoded.userId },
          ],
        },
        orderBy: {
          createdAt: "asc",
        },
      });

      return NextResponse.json(messages);
    }

    // 2. Fetch all other users in the directory to initialize chat contacts
    const users = await prisma.user.findMany({
      where: {
        id: { not: decoded.userId },
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
      },
    });

    // For each user, fetch the last message exchanged (if any) to populate the chat sidebar list
    const contactsWithLastMsg = await Promise.all(
      users.map(async (u) => {
        const lastMsg = await prisma.message.findFirst({
          where: {
            OR: [
              { senderId: decoded.userId, receiverId: u.id },
              { senderId: u.id, receiverId: decoded.userId },
            ],
          },
          orderBy: {
            createdAt: "desc",
          },
        });

        return {
          ...u,
          lastMsgText: lastMsg?.text || "No messages yet.",
          lastMsgTime: lastMsg?.createdAt || null,
        };
      })
    );

    // Sort contacts: those with messages first, ordered by last message time descending
    contactsWithLastMsg.sort((a, b) => {
      if (a.lastMsgTime && b.lastMsgTime) {
        return new Date(b.lastMsgTime).getTime() - new Date(a.lastMsgTime).getTime();
      }
      if (a.lastMsgTime) return -1;
      if (b.lastMsgTime) return 1;
      return a.name.localeCompare(b.name);
    });

    return NextResponse.json(contactsWithLastMsg);
  } catch (error: any) {
    console.error("GET Messages API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve messages" },
      { status: 500 }
    );
  }
}

// POST: Send a message to a contact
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
    const { receiverId, text } = body;

    if (!receiverId || !text) {
      return NextResponse.json(
        { error: "Missing required fields (receiverId, text)" },
        { status: 400 }
      );
    }

    // Create message record
    const newMessage = await prisma.message.create({
      data: {
        senderId: decoded.userId,
        receiverId,
        text,
      },
    });

    // Send real-time notification to receiver
    const sender = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { name: true },
    });
    const preview = text.length > 30 ? text.substring(0, 30) + "..." : text;
    await createNotification(
      receiverId,
      "mentions",
      `${sender?.name || "Someone"} sent you a message: "${preview}"`,
      "/messages"
    );

    return NextResponse.json(newMessage, { status: 201 });
  } catch (error: any) {
    console.error("POST Message Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
