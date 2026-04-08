import { db } from "@/lib/db";
import { Bot, UserCircle, Sparkles, MessageSquareOff } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function SharedChatPage({ params }: { params: Promise<{ chatId: string }> }) {
  const resolvedParams = await params;
  const chat = await db.chat.findUnique({
    where: { id: resolvedParams.chatId, isShared: true },
    include: {
      messages: { orderBy: { createdAt: "asc" } }
    }
  });

  if (!chat) {
    return (
      <div className="min-h-screen bg-[#0e0e0e] flex flex-col items-center justify-center text-[#e5e2e1]">
        <MessageSquareOff size={48} className="text-[#464554] mb-4" />
        <h1 className="text-2xl font-bold font-jakarta text-[#e1e0ff] mb-2">Chat not found or Private</h1>
        <p className="text-[#c7c4d7] mb-6">This chat session is either invalid or made private by the owner.</p>
        <Link href="/" className="px-6 py-2.5 bg-[#2a2a2a] hover:bg-[#353534] rounded-full border border-[#464554]/30 transition-colors">
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <header className="h-16 flex items-center justify-between px-6 border-b border-[#464554]/10 bg-[#0e0e0e]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-linear-to-tr from-[#6366f1] to-[#c0c1ff] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-jakarta font-bold text-[#e1e0ff]">BhashaSetu</span>
        </div>
        <div className="text-xs font-semibold px-3 py-1 bg-[#201f1f] text-[#c7c4d7] rounded-md border border-[#464554]/20">
          Read Only
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 sm:p-8">
        <div className="max-w-3xl mx-auto space-y-8 pb-10 mt-6">
          <div className="text-center mb-10">
            <h1 className="text-2xl font-bold text-[#e1e0ff] mb-2">{chat.title}</h1>
            <p className="text-sm text-[#464554]">Shared Session • {new Date(chat.createdAt).toLocaleDateString()}</p>
          </div>

          {chat.messages.map(m => (
            <div key={m.id} className={`flex gap-4 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "assistant" && (
                <div className="w-8 h-8 shrink-0 rounded-full bg-[#1c1b1b] border border-[#8083ff]/30 flex items-center justify-center mt-1">
                  <Bot size={16} className="text-[#c0c1ff]" />
                </div>
              )}
              
              <div className={`px-5 py-3.5 max-w-[85%] rounded-2xl text-[15px] leading-relaxed shadow-sm ${
                m.role === "user" 
                  ? "bg-[#201f1f] border border-[#464554]/20 text-[#e5e2e1] rounded-tr-sm" 
                  : "bg-[#1c1b1b] border border-[#8083ff]/10 text-[#d7d4e7] rounded-tl-sm shadow-[0_4px_24px_rgba(0,0,0,0.2)]"
              }`}>
                {m.content}
              </div>

              {m.role === "user" && (
                <div className="w-8 h-8 shrink-0 rounded-full bg-[#2a2a2a] flex items-center justify-center mt-1">
                  <UserCircle size={18} className="text-[#c7c4d7]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-[#0e0e0e] border-t border-[#464554]/10 p-4 shrink-0 text-center">
        <p className="text-sm text-[#c7c4d7]">Want to summarize policies or schemes in your native language?</p>
        <Link href="/chat" className="inline-block mt-3 px-6 py-2 bg-[#8083ff] hover:bg-[#6366f1] text-white rounded-lg transition-colors font-medium">
          Start your own Chat
        </Link>
      </div>
    </div>
  );
}
