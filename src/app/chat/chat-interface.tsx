"use client";

import { useChat, type UIMessage as UIMessage } from "@ai-sdk/react";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  Plus,
  Send,
  Settings,
  UserCircle,
  Bot,
  Share,
  MessageSquare,
} from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { toggleShareChat } from "@/actions/chat-actions";
import ReactMarkdown from "react-markdown";

export default function ChatInterface({
  initialChats,
  isGuest,
}: {
  initialChats: any[];
  isGuest: boolean;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [chatId, setChatId] = useState<string>(() =>
    typeof window !== "undefined" ? crypto.randomUUID() : "new-session",
  );

  const options: any = {
    api: "/api/chat",
    body: {
      chatId,
      isGuest,
    },
  };

  const [input, setInput] = useState("");

  const chatState = useChat({
    id: chatId || "default",
    body: {
      chatId,
      isGuest,
    },
    onError: (err: any) => console.error("API Error:", err),
  } as any) as any;

  const { messages, status, sendMessage, setMessages } = chatState;

  const isLoading = status !== "ready";

  const handleInputChange = (e: any) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const textToSend = input;
    setInput("");

    await sendMessage({ role: "user", content: textToSend });
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleNewChat = () => {
    setMessages([]);
    setChatId(crypto.randomUUID());
  };

  const shareChat = async () => {
    if (isGuest) {
      alert("Please log in to share chats.");
      return;
    }
    const res = await toggleShareChat(chatId, true);
    if (res?.success) {
      const url = `${window.location.origin}/share/${chatId}`;
      navigator.clipboard.writeText(url);
      alert("Chat sharing link copied to clipboard!");
    } else {
      alert("Failed to share chat.");
    }
  };
  console.log("Current Input:", input, "| Is Loading?:", isLoading);
  return (
    <>
      {/* Sidebar Overlay for Mobile */}
      {!isGuest && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      {!isGuest && (
        <div
          className={`fixed md:static inset-y-0 left-0 w-72 bg-[#0e0e0e] border-r border-[#464554]/20 flex flex-col z-30 transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        >
          <div className="p-4 flex items-center justify-between border-b border-[#464554]/10">
            <h2 className="font-jakarta font-semibold tracking-wide text-[#e1e0ff]">
              BhashaSetu
            </h2>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-[#c7c4d7]"
            >
              <Menu size={20} />
            </button>
          </div>

          <div className="p-4">
            <button
              onClick={handleNewChat}
              className="w-full flex items-center gap-2 px-4 py-2.5 bg-[#201f1f] hover:bg-[#2a2a2a] border border-[#464554]/30 rounded-lg text-[#e5e2e1] transition-all"
            >
              <Plus size={18} className="text-[#8083ff]" />
              <span className="font-medium text-sm">New Session</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 space-y-1">
            <p className="text-xs font-semibold text-[#c7c4d7]/70 uppercase tracking-wider px-3 mb-2 mt-4">
              Recent Transcripts
            </p>
            {initialChats.map((chat) => (
              <button
                key={chat.id}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-left rounded-md hover:bg-[#1c1b1b] text-[#e5e2e1] group transition-colors"
                onClick={() => {
                  setChatId(chat.id);

                  if (chat.messages) {
                    setMessages(chat.messages);
                  } else {
                    setMessages([]);
                  }
                }}
              >
                <MessageSquare
                  size={16}
                  className="text-[#c7c4d7] group-hover:text-[#c0c1ff]"
                />
                <span className="text-sm truncate flex-1">{chat.title}</span>
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-[#464554]/10 flex items-center justify-between">
            <UserButton
              appearance={{ elements: { userButtonAvatarBox: "w-8 h-8" } }}
            />
            <Settings
              size={18}
              className="text-[#c7c4d7] hover:text-white cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative bg-[#131313]">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b border-[#464554]/10 bg-[#131313]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            {!isGuest && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden text-[#c7c4d7]"
              >
                <Menu size={22} />
              </button>
            )}
            <h1 className="font-semibold text-[#e1e0ff]">Chat Session</h1>
          </div>
          <div className="flex items-center gap-4">
            {isGuest ? (
              <Link
                href="/sign-in"
                className="text-xs font-semibold bg-[#2a2a2a] px-4 py-1.5 rounded-full hover:bg-[#353534] transition-colors border border-[#464554]/30"
              >
                Sign in to Save
              </Link>
            ) : (
              <button
                onClick={shareChat}
                className="flex items-center gap-2 text-sm text-[#c7c4d7] hover:text-[#c0c1ff] transition-colors"
              >
                <Share size={16} />{" "}
                <span className="hidden sm:inline">Share</span>
              </button>
            )}
          </div>
        </header>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-3xl mx-auto space-y-8 pb-32">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full mt-20 md:mt-32 text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#1c1b1b] border border-[#464554]/20 flex items-center justify-center mb-6">
                  <Bot size={32} className="text-[#c0c1ff]" />
                </div>
                <h2 className="font-jakarta text-2xl font-bold text-[#e1e0ff] mb-2">
                  How can I assist you today?
                </h2>
                <p className="text-[#c7c4d7] max-w-sm">
                  Type your query in Hindi, English, or any regional dialect. I
                  will adapt automatically.
                </p>
              </div>
            ) : (
              messages.map((m: UIMessage) => (
                <div
                  key={m.id}
                  className={`flex gap-4 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {m.role === "assistant" && (
                    <div className="w-8 h-8 shrink-0 rounded-full bg-[#1c1b1b] border border-[#8083ff]/30 flex items-center justify-center mt-1">
                      <Bot size={16} className="text-[#c0c1ff]" />
                    </div>
                  )}

                  <div
                    className={`px-5 py-3.5 max-w-[85%] rounded-2xl text-[15px] leading-relaxed shadow-sm ${
                      m.role === "user"
                        ? "bg-[#201f1f] border border-[#464554]/20 text-[#e5e2e1] rounded-tr-sm"
                        : "bg-[#1c1b1b] border border-[#8083ff]/10 text-[#d7d4e7] rounded-tl-sm shadow-[0_4px_24px_rgba(0,0,0,0.2)]"
                    }`}
                  >
                    <div className="space-y-2">
                      <ReactMarkdown
                        components={{
                          ul: ({ node, ...props }) => (
                            <ul
                              className="list-disc pl-4 space-y-1"
                              {...props}
                            />
                          ),
                          ol: ({ node, ...props }) => (
                            <ol
                              className="list-decimal pl-4 space-y-1"
                              {...props}
                            />
                          ),
                          strong: ({ node, ...props }) => (
                            <strong
                              className="font-semibold text-white"
                              {...props}
                            />
                          ),
                          p: ({ node, ...props }) => (
                            <p className="mb-2" {...props} />
                          ),
                        }}
                      >
                        {m.parts
                          ? m.parts
                              .filter((part: any) => part.type === "text")
                              .map((part: any) => part.text)
                              .join("")
                          : // @ts-ignore
                            m.content || ""}
                      </ReactMarkdown>
                    </div>
                  </div>

                  {m.role === "user" && (
                    <div className="w-8 h-8 shrink-0 rounded-full bg-[#2a2a2a] flex items-center justify-center mt-1">
                      <UserCircle size={18} className="text-[#c7c4d7]" />
                    </div>
                  )}
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex gap-4 justify-start">
                <div className="w-8 h-8 shrink-0 rounded-full bg-[#1c1b1b] border border-[#8083ff]/30 flex items-center justify-center mt-1">
                  <Bot size={16} className="text-[#c0c1ff]" />
                </div>
                <div className="px-5 py-3.5 rounded-2xl bg-[#1c1b1b] border border-[#8083ff]/10">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#6366f1] rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-[#6366f1] rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 bg-[#6366f1] rounded-full animate-bounce [animation-delay:0.4s]" />
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-linear-to-t from-[#131313] via-[#131313] to-transparent">
          <div className="mx-auto max-w-3xl relative">
            <form
              onSubmit={handleSubmit}
              className="relative flex items-center"
            >
              <input
                id="chat-input"
                name="prompt"
                value={input}
                onChange={handleInputChange}
                placeholder="Ask about schemes, policies, or services..."
                className="w-full bg-[#0e0e0e] border border-[#464554]/40 focus:border-[#8083ff]/50 rounded-2xl py-4 pl-6 pr-16 text-[#e5e2e1] placeholder:text-[#464554] focus:outline-none focus:ring-4 focus:ring-[#8083ff]/10 shadow-[0_0_15px_rgba(0,0,0,0.3)] transition-all"
              />
              <button
                type="submit"
                disabled={isLoading || !input || input.trim() === ""}
                className="absolute right-3 p-2 bg-[#8083ff] hover:bg-[#6366f1] disabled:bg-[#353534] disabled:text-[#464554] text-white rounded-xl transition-colors"
              >
                <Send size={18} />
              </button>
            </form>
            <p className="text-center text-[11px] text-[#464554] mt-3 tracking-wide">
              BhashaSetu can make mistakes. Verify critical government
              information.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
