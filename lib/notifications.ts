import { prisma } from "@/lib/prisma";

export async function createNotification(
  userId: string,
  type: string, // "connections" | "jobs" | "system" | "mentions"
  text: string,
  actionUrl?: string
) {
  try {
    return await prisma.notification.create({
      data: {
        userId,
        type,
        text,
        actionUrl,
      },
    });
  } catch (err) {
    console.error("Failed to create notification:", err);
    return null;
  }
}
