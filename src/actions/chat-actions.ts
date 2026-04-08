"use server";

import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function getUserChats() {
  const { userId } = await auth();

  if (!userId) {
    return [];
  }

  try {
    const chats = await db.chat.findMany({
      where: { userId },
      orderBy: { updatedAt: "desc" },
    });
    return chats;
  } catch (error) {
    console.error("Failed to fetch user chats:", error);
    return [];
  }
}

export async function getChatAction(chatId: string) {
  try {
    const chat = await db.chat.findUnique({
      where: { id: chatId },
      include: {
        messages: {
          orderBy: { createdAt: "asc" }
        }
      }
    });

    if (!chat) return { error: "Chat not found" };

    return { chat };
  } catch (error) {
    return { error: "Failed to fetch chat details." };
  }
}

export async function toggleShareChat(chatId: string, isShared: boolean) {
  const { userId } = await auth();

  if (!userId) {
    return { error: "Unauthorized" };
  }

  try {
    
    const chat = await db.chat.findUnique({ where: { id: chatId } });
    if (!chat || chat.userId !== userId) {
      return { error: "Unauthorized" };
    }

    const updated = await db.chat.update({
      where: { id: chatId },
      data: { isShared },
    });
    
    revalidatePath(`/chat`);
    revalidatePath(`/share/${chatId}`);
    return { success: true, isShared: updated.isShared };
  } catch (error) {
    return { error: "Failed to toggle sharing." };
  }
}
