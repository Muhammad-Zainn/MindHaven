import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MindHaven | Predicting Wellness",
  description: "AI-driven biometric wearable and open telehealth marketplace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 min-h-screen flex flex-col`}>
        {/* Global Navigation Bar */}
        <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              
              {/* Logo */}
              <Link href="/" className="flex-shrink-0 flex items-center gap-1 cursor-pointer">
                <span className="font-black text-2xl tracking-tight text-slate-800">Mind</span>
                <span className="font-black text-2xl tracking-tight text-teal-500">Haven</span>
              </Link>
              
              {/* Nav Links */}
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/directory" className="text-slate-600 hover:text-teal-500 font-medium transition-colors">
                  Directory
                </Link>
                <Link href="/dashboard" className="text-slate-600 hover:text-teal-500 font-medium transition-colors">
                  Dashboard
                </Link>
                <Link href="/hr-dashboard" className="text-slate-600 hover:text-teal-500 font-medium transition-colors">
                  For Employers
                </Link>
                <Link href="/auth/login" className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-full font-semibold transition-all shadow-sm">
                  Sign In
                </Link>
                <Link href="/dashboard/profile" className="text-slate-600 hover:text-teal-500 font-medium transition-colors flex items-center gap-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                    Profile
                </Link>
              </div>

            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-grow">
          {children}
        </main>
      </body>
    </html>
  );
}