"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HavenSanctuary() {
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState("Ready");
  const [chatMessage, setChatMessage] = useState("");
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'I am here with you, Zain. Your heart rate variability is a bit low right now. Would you like to do a quick grounding exercise, or just vent?' }
  ]);

  // The Breathing Animation Sequence
  useEffect(() => {
    if (!isBreathing) return;

    const runBreathingCycle = () => {
      setBreathPhase("Breathe In...");
      setTimeout(() => {
        setBreathPhase("Hold...");
        setTimeout(() => {
          setBreathPhase("Breathe Out slowly...");
        }, 4000); // Hold for 4s, then exhale
      }, 4000); // Inhale for 4s, then hold
    };

    runBreathingCycle();
    const interval = setInterval(runBreathingCycle, 12000); // Total cycle 12s

    return () => clearInterval(interval);
  }, [isBreathing]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { role: 'user', text: chatMessage }]);
    setChatMessage("");

    // Fake AI Response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: 'I hear you. It is completely okay to feel overwhelmed by that. Let’s focus on physically relaxing your shoulders for a moment while we talk.' 
      }]);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-teal-500/30 selection:text-teal-200 flex flex-col">
      
      <div className="max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 pt-8 md:pt-12 flex-grow flex flex-col">
        
        {/* Inline Page Header (Replaced the Nav Bar) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-teal-500/20 flex items-center justify-center">
              <div className="w-3 h-3 bg-teal-400 rounded-full animate-pulse"></div>
            </div>
            <h1 className="font-black text-2xl tracking-tight text-white">Haven <span className="text-teal-400 font-light">Sanctuary</span></h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="px-5 py-2.5 rounded-full text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700">
              Emergency Contacts
            </button>
            <Link href="/dashboard" className="px-5 py-2.5 rounded-full text-sm font-bold text-slate-900 bg-white hover:bg-slate-200 transition-colors shadow-sm">
              Exit to Dashboard
            </Link>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-grow">
          
          {/* LEFT/CENTER COLUMN: The Haven AI Interface */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* AI Interactive Area */}
            <div className="flex-grow bg-slate-800/50 border border-slate-700/50 rounded-3xl p-6 md:p-10 flex flex-col relative overflow-hidden shadow-2xl">
              
              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none"></div>

              {isBreathing ? (
                /* THE BREATHING MODE */
                <div className="flex-grow flex flex-col items-center justify-center relative z-10 animate-in fade-in duration-1000">
                  <button 
                    onClick={() => setIsBreathing(false)}
                    className="absolute top-0 right-0 text-slate-400 hover:text-white text-sm bg-slate-800/80 px-4 py-2 rounded-full backdrop-blur-sm transition-colors"
                  >
                    End Exercise
                  </button>
                  
                  <div className="relative flex items-center justify-center w-64 h-64 mb-12">
                    {/* Expanding/Contracting Circles */}
                    <div className={`absolute rounded-full bg-teal-500/20 transition-all ease-in-out ${breathPhase === "Breathe In..." ? "w-64 h-64 duration-[4000ms]" : breathPhase === "Hold..." ? "w-64 h-64 duration-1000" : "w-32 h-32 duration-[6000ms]"}`}></div>
                    <div className={`absolute rounded-full bg-teal-400/40 transition-all ease-in-out ${breathPhase === "Breathe In..." ? "w-48 h-48 duration-[4000ms]" : breathPhase === "Hold..." ? "w-48 h-48 duration-1000" : "w-24 h-24 duration-[6000ms]"}`}></div>
                    <div className="absolute w-16 h-16 rounded-full bg-teal-400 shadow-[0_0_40px_rgba(45,212,191,0.6)]"></div>
                  </div>

                  <h2 className="text-4xl font-black text-white tracking-tight mb-2 transition-all duration-500">
                    {breathPhase}
                  </h2>
                  <p className="text-teal-200 font-medium">Follow the circle.</p>
                </div>
              ) : (
                /* THE CHAT MODE */
                <div className="flex-grow flex flex-col relative z-10">
                  <div className="flex-grow overflow-y-auto space-y-6 mb-6 pr-4 scrollbar-thin scrollbar-thumb-slate-700">
                    {messages.map((msg, i) => (
                      <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] rounded-2xl px-6 py-4 ${
                          msg.role === 'user' 
                            ? 'bg-slate-700 text-white shadow-md' 
                            : 'bg-teal-900/30 border border-teal-500/20 text-teal-50 shadow-sm'
                        }`}>
                          <p className="leading-relaxed">{msg.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Suggested Actions (Show only if no user messages yet) */}
                  {messages.length === 1 && (
                    <div className="flex flex-wrap gap-3 mb-6">
                      <button 
                        onClick={() => setIsBreathing(true)}
                        className="flex items-center gap-2 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 text-teal-300 px-5 py-3 rounded-full text-sm font-bold transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        Start Grounding Exercise
                      </button>
                      <button 
                        onClick={() => setChatMessage("I just feel really overwhelmed with work right now.")}
                        className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 px-5 py-3 rounded-full text-sm font-medium transition-all"
                      >
                        I need to vent
                      </button>
                    </div>
                  )}

                  <form onSubmit={handleSendMessage} className="relative">
                    <input 
                      type="text" 
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Type whatever is on your mind..."
                      className="w-full bg-slate-900/80 border border-slate-700 rounded-2xl py-4 pl-6 pr-16 text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                    />
                    <button type="submit" className="absolute right-2 top-2 bottom-2 bg-teal-500 hover:bg-teal-400 text-slate-900 p-2 rounded-xl transition-colors flex items-center justify-center aspect-square">
                      <svg className="w-5 h-5 translate-x-px" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Biometric Telemetry */}
          <div className="flex flex-col gap-6">
            
            {/* User Profile Hook */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-6 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-teal-500 to-blue-500 p-1">
                  <div className="w-full h-full bg-slate-900 rounded-full border-2 border-slate-900 flex items-center justify-center overflow-hidden">
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Zain" alt="User Profile" className="w-12 h-12" />
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">Zain</h3>
                  <p className="text-slate-400 text-sm">Sanctuary Active</p>
                </div>
              </div>
              <div className="w-full h-px bg-slate-700/50 mb-6"></div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Haven-Band</span>
                  <span className="flex items-center gap-2 text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-md">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                    SYNCED
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Battery</span>
                  <span className="text-white text-sm font-medium">84%</span>
                </div>
              </div>
            </div>

            {/* Live Vitals (Smoke & Mirrors for Pitch) */}
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-6 backdrop-blur-sm flex-grow">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Live Biometrics</h4>
              
              <div className="space-y-6">
                {/* HRV */}
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-slate-300 font-medium">HRV (Stress Indicator)</span>
                    <span className="text-2xl font-black text-orange-400">32<span className="text-xs font-normal text-slate-500 ml-1">ms</span></span>
                  </div>
                  <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-red-500 to-orange-400 w-[30%]"></div>
                  </div>
                  <p className="text-xs text-orange-400/80 mt-2 font-medium">Below optimal baseline</p>
                </div>

                {/* Heart Rate */}
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-slate-300 font-medium">Resting Heart Rate</span>
                    <span className="text-2xl font-black text-white">88<span className="text-xs font-normal text-slate-500 ml-1">bpm</span></span>
                  </div>
                  <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500 w-[70%]"></div>
                  </div>
                </div>

                 {/* EDA Sensor */}
                 <div className="pt-4 border-t border-slate-700/50">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">EDA (Skin Conductance)</span>
                    <span className="text-white text-sm font-bold">Elevated</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}