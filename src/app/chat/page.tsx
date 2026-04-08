import ChatInterface from "./chat-interface";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db"; 

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ChatPage() {
  const { userId } = await auth();
  
 
  const chats = userId ? await db.chat.findMany({
    where: { userId: userId },
    orderBy: { createdAt: "desc" }, 
    include: {
      messages: {
        orderBy: { createdAt: "asc" } 
      }
    }
  }) : [];

  return (
    <div className="flex h-screen w-full bg-[#131313] text-[#e5e2e1] overflow-hidden">
      <ChatInterface initialChats={chats} isGuest={!userId} />
    </div>
  );
}