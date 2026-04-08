import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";

const SYSTEM_PROMPT = `You are BhashaSetu, a helpful assistant for the Government of Rajasthan. You must ALWAYS reply in the exact same language and dialect the user uses. If they speak Hindi, reply in Hindi. If English, reply in English. Be concise and accurate regarding government schemes.`;

export async function POST(req: Request) {
  try {
    const { messages, chatId, isGuest } = await req.json();
    const { userId } = await auth();

    const safeChatId = chatId || crypto.randomUUID();


    const cleanMessages = messages.map((msg: any) => {
      let textContent = msg.content;
      if (!textContent && Array.isArray(msg.parts)) {
        textContent = msg.parts
          .filter((p: any) => p.type === 'text' || p.text)
          .map((p: any) => p.text)
          .join('');
      }
      return {
        role: msg.role,
        content: typeof textContent === "string" && textContent.trim() !== "" ? textContent : " "
      };
    });

    if (!isGuest && userId) {
    
      const existingChat = await db.chat.findUnique({ where: { id: safeChatId } });
      
      if (!existingChat) {
        const title = cleanMessages[0]?.content.substring(0, 50) || "New Conversation";
        await db.chat.create({
          data: {
            id: safeChatId,
            userId,
            title,
          }
        });
      }
      
      const userMsg = cleanMessages[cleanMessages.length - 1];
      if (userMsg && userMsg.role === "user") {
         await db.message.create({
            data: {
              chatId: safeChatId, 
              role: "user",
              content: userMsg.content,
            }
         });
      }
    }

    const result = streamText({
      model: google('gemini-2.5-flash'),
      system: SYSTEM_PROMPT,
      messages: cleanMessages,
      async onFinish({ text }) {
        if (!isGuest && userId) {
           await db.message.create({
              data: {
                chatId: safeChatId,
                role: "assistant",
                content: text,
              }
           });
        }
      }
    });

    return (result as any).toUIMessageStreamResponse();
   
  } catch (error) {
    console.error("AI Streaming Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}