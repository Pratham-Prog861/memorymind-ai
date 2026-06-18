import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Providers from "@/components/shared/Providers";
import Sidebar from "@/components/shared/Sidebar";
import Navbar from "@/components/shared/Navbar";
import Header from "@/components/shared/Header";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "MemoryMind AI",
  description: "AI-Powered Photo Management for Immich & Gemini 2.5 Flash",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full dark", inter.variable)}>
      <body className="h-full bg-black text-zinc-100 flex flex-col md:flex-row overflow-hidden font-sans antialiased">
        <Providers>
          <Sidebar />
          <div className="flex flex-col flex-1 overflow-hidden min-h-screen">
            <Navbar />
            <Header />
            <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-zinc-950/20">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
