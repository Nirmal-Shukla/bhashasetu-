import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BhashaSetu | AI Language Assistant",
  description: "BhashaSetu, a helpful assistant for the Government of Rajasthan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${plusJakarta.variable} ${inter.variable} h-full antialiased dark`}
        style={{ colorScheme: "dark" }}
      >
        <body className="font-inter bg-[#131313] text-[#e5e2e1] min-h-full flex flex-col">{children}</body>
      </html>
    </ClerkProvider>
  );
}
