import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

export default async function LandingPage() {
  const { userId } = await auth();

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-[#e5e2e1] flex flex-col relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-[#6366f1] opacity-[0.05] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] bg-[#ffb95f] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />

      {/* Translucent Navigation */}
      <nav className="w-full flex items-center justify-between px-8 md:px-16 py-6 z-10 sticky top-0 bg-[#131313]/60 backdrop-blur-2xl border-b border-[#464554]/15">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-linear-to-tr from-[#6366f1] to-[#c0c1ff] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-jakarta font-bold text-xl tracking-tight text-[#e1e0ff]">BhashaSetu</span>
        </div>
        <div className="flex items-center gap-6">
          {!userId ? (
            <>
              <Link href="/sign-in" className="text-sm font-medium text-[#c7c4d7] hover:text-white transition-colors duration-200 cursor-pointer">
                Sign In
              </Link>
              <Link href="/chat" className="text-sm font-semibold bg-[#2a2a2a] bg-opacity-70 backdrop-blur-md px-5 py-2.5 rounded-full border-t border-l border-[#464554]/20 hover:bg-[#353534] transition-all duration-300">
                Start Chatting
              </Link>
            </>
          ) : (
            <>
              <Link href="/chat" className="text-sm font-semibold text-[#c7c4d7] hover:text-white transition-colors duration-200">
                Go to Dashboard
              </Link>
              <UserButton appearance={{ elements: { userButtonAvatarBox: "w-8 h-8" } }} />
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col justify-center px-8 md:px-16 z-10 pt-20 pb-32">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1c1b1b] border border-[#ffb95f]/30 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#ffb95f] animate-pulse" />
            <span className="text-xs font-semibold tracking-wider text-[#ffb95f] uppercase">Government Certified</span>
          </div>

          <h1 className="font-jakarta text-5xl md:text-7xl font-extrabold text-[#e1e0ff] leading-[1.1] tracking-[-0.02em] mb-6">
            The Digital <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#c0c1ff] to-[#8083ff]">Curator</span> of Language.
          </h1>

          <p className="text-lg md:text-xl text-[#c7c4d7] max-w-2xl leading-relaxed mb-10 border-l px-6 py-2 border-[#1c1b1b]">
            A premium, language-agnostic interface connecting citizens of Rajasthan with essential government schemes, seamlessly breaking dialect barriers in real-time.
          </p>

          <div className="flex items-center gap-6">
            <Link href="/chat" className="flex items-center gap-3 px-8 py-4 bg-[#8083ff] text-white rounded-md hover:bg-[#6366f1] hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all duration-300 font-medium tracking-wide">
              Start Anonymous Session <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
