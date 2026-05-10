"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-slate-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-1 cursor-pointer">
            <span className="font-black text-2xl tracking-tight text-slate-800">Mind</span>
            <span className="font-black text-2xl tracking-tight text-teal-500">Haven</span>
          </Link>
          
          {/* Desktop Navigation */}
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
            <Link href="/dashboard/profile" className="text-slate-600 hover:text-teal-500 font-medium transition-colors flex items-center gap-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              Profile
            </Link>
            <Link href="/auth/login" className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-full font-semibold transition-all shadow-sm active:scale-95">
              Sign In
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-teal-500 focus:outline-none p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            <Link 
              href="/directory" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 rounded-xl font-bold transition-colors"
            >
              Directory
            </Link>
            <Link 
              href="/dashboard" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 rounded-xl font-bold transition-colors"
            >
              Dashboard
            </Link>
            <Link 
              href="/hr-dashboard" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 rounded-xl font-bold transition-colors"
            >
              For Employers
            </Link>
            <Link 
              href="/dashboard/profile" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-600 rounded-xl font-bold transition-colors flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              Profile & Security
            </Link>
            <div className="pt-4 pb-2 border-t border-slate-100">
              <Link 
                href="/auth/login" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-center px-4 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-bold transition-colors shadow-sm"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}