"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PanicMode() {
  const [phase, setPhase] = useState("Breathe In");
  const [timer, setTimer] = useState(4);
  const [cycleCount, setCycleCount] = useState(0);

  // 4-7-8 Tactical Breathing for Panic Attacks
  useEffect(() => {
    let interval: NodeJS.Timeout;

    const runBreathing = () => {
      // Phase 1: Inhale (4 seconds)
      setPhase("Breathe In");
      setTimer(4);
      
      setTimeout(() => {
        // Phase 2: Hold (7 seconds)
        setPhase("Hold");
        setTimer(7);
        
        setTimeout(() => {
          // Phase 3: Exhale (8 seconds)
          setPhase("Exhale slowly");
          setTimer(8);
          
          setTimeout(() => {
            setCycleCount(prev => prev + 1);
          }, 8000);
          
        }, 7000);
        
      }, 4000);
    };

    runBreathing();
    interval = setInterval(runBreathing, 19000); // 4 + 7 + 8 = 19s total cycle

    return () => clearInterval(interval);
  }, [cycleCount]);

  // Visual countdown timer
  useEffect(() => {
    if (timer > 0) {
      const countdown = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(countdown);
    }
  }, [timer]);

  return (
    <div className="fixed inset-0 bg-slate-950 text-slate-100 font-sans flex flex-col items-center justify-center z-[100] overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div 
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] pointer-events-none transition-all ease-in-out ${
          phase === "Breathe In" ? "w-[80vw] h-[80vw] bg-teal-500/20 duration-[4000ms]" : 
          phase === "Hold" ? "w-[80vw] h-[80vw] bg-teal-400/20 duration-[7000ms]" : 
          "w-[30vw] h-[30vw] bg-blue-500/10 duration-[8000ms]"
        }`}
      ></div>

      {/* Main Breathing Circle */}
      <div className="relative flex flex-col items-center justify-center z-10 w-full px-4">
        
        <div className="relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 mb-12">
          {/* Outer expanding ring */}
          <div 
            className={`absolute rounded-full border-2 border-teal-500/30 transition-all ease-in-out ${
              phase === "Breathe In" ? "w-full h-full duration-[4000ms]" : 
              phase === "Hold" ? "w-full h-full duration-[7000ms]" : 
              "w-1/3 h-1/3 duration-[8000ms]"
            }`}
          ></div>
          
          {/* Inner solid circle */}
          <div 
            className={`absolute rounded-full bg-gradient-to-tr from-teal-500 to-teal-400 flex items-center justify-center shadow-[0_0_60px_rgba(45,212,191,0.4)] transition-all ease-in-out ${
              phase === "Breathe In" ? "w-3/4 h-3/4 duration-[4000ms]" : 
              phase === "Hold" ? "w-3/4 h-3/4 duration-[7000ms]" : 
              "w-1/3 h-1/3 duration-[8000ms]"
            }`}
          >
            <span className="text-4xl sm:text-6xl font-black text-white/90 tabular-nums">
              {timer > 0 ? timer : ""}
            </span>
          </div>
        </div>

        {/* Instruction Text */}
        <div className="h-24 flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2 transition-all duration-300">
            {phase}
          </h1>
          <p className="text-lg text-teal-200/80 font-medium animate-pulse">
            Focus only on the circle.
          </p>
        </div>

      </div>

      {/* Action Bar at the very bottom */}
      <div className="absolute bottom-0 left-0 w-full p-6 sm:p-10 flex flex-col sm:flex-row gap-4 items-center justify-between bg-gradient-to-t from-slate-950 to-transparent z-20">
        
        <Link 
          href="/dashboard"
          className="w-full sm:w-auto px-8 py-4 rounded-full text-slate-300 bg-slate-800/80 hover:bg-slate-700 hover:text-white font-bold transition-all backdrop-blur-md border border-slate-700 text-center"
        >
          I am feeling better
        </Link>
        
        <button className="w-full sm:w-auto px-8 py-4 rounded-full text-white bg-red-500/90 hover:bg-red-500 font-bold shadow-lg shadow-red-500/20 transition-all backdrop-blur-md flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
          Connect to Emergency Support
        </button>

      </div>

    </div>
  );
}