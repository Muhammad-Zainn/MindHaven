import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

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
        
        {/* Insert the new Client Component Navbar here */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-grow">
          {children}
        </main>
        
      </body>
    </html>
  );
}