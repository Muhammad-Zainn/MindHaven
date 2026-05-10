"use client";

import { useState } from 'react';

export default function ClinicalHistory() {
  // Mock data to make the prototype look lived-in
  const timelineEvents = [
    { 
      id: 1, 
      date: "Today", 
      time: "2:30 PM", 
      type: "alert", 
      title: "Elevated Stress Alert", 
      desc: "HRV dropped to 32ms. Triggered Haven Sanctuary.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>,
      color: "text-orange-500",
      bg: "bg-orange-100"
    },
    { 
      id: 2, 
      date: "Today", 
      time: "2:35 PM", 
      type: "intervention", 
      title: "Haven Sanctuary Session", 
      desc: "Completed 5-minute guided 4-4-6 breathing exercise. HRV recovered to 45ms.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>,
      color: "text-teal-500",
      bg: "bg-teal-100"
    },
    { 
      id: 3, 
      date: "May 08, 2026", 
      time: "9:00 AM", 
      type: "appointment", 
      title: "Telehealth Session", 
      desc: "45-minute video consultation with Dr. Sarah Ahmed (CBT).",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path>,
      color: "text-blue-500",
      bg: "bg-blue-100"
    },
    { 
      id: 4, 
      date: "May 06, 2026", 
      time: "11:45 PM", 
      type: "sleep", 
      title: "Poor Sleep Quality Detected", 
      desc: "Haven-Band recorded only 4.2 hours of restorative sleep.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>,
      color: "text-slate-500",
      bg: "bg-slate-200"
    },
    { 
      id: 5, 
      date: "May 01, 2026", 
      time: "10:15 AM", 
      type: "system", 
      title: "Baseline Established", 
      desc: "Smart Intake completed. Haven-Band paired successfully.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>,
      color: "text-green-500",
      bg: "bg-green-100"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-teal-500/30 selection:text-teal-900 pb-12">
      
      <main className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 pt-8 md:pt-12">
        
        {/* New Page Header (Replaced the Nav Bar) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">Clinical History</h1>
            <p className="text-slate-500 font-medium mt-1">Your secure, 30-day biometric and activity log.</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 transition-colors border border-slate-200 shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Export Record
          </button>
        </div>

        {/* At a Glance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm text-center">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Time on Platform</h4>
            <p className="text-2xl font-black text-slate-800">10 Days</p>
          </div>
          <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm text-center">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Alerts Managed</h4>
            <p className="text-2xl font-black text-slate-800">3</p>
          </div>
          <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm text-center">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Grounding Sessions</h4>
            <p className="text-2xl font-black text-teal-600">8</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="font-bold text-slate-800 text-lg">Activity Log</h3>
            <select className="bg-white border border-slate-200 text-slate-600 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-teal-500 cursor-pointer">
              <option>All Events</option>
              <option>Biometric Alerts</option>
              <option>Therapy Sessions</option>
              <option>Haven AI Usage</option>
            </select>
          </div>
          
          <div className="p-6 sm:p-8">
            <div className="relative border-l-2 border-slate-100 pl-6 space-y-10 ml-3">
              
              {timelineEvents.map((event) => (
                <div key={event.id} className="relative">
                  {/* Timeline Dot/Icon */}
                  <div className={`absolute -left-[45px] w-10 h-10 rounded-full flex items-center justify-center border-4 border-white ${event.bg} ${event.color} shadow-sm`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {event.icon}
                    </svg>
                  </div>
                  
                  {/* Event Content */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="font-bold text-slate-800 text-lg">{event.title}</h4>
                      <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                        {event.date} • {event.time}
                      </span>
                    </div>
                    <p className="text-slate-500 leading-relaxed text-sm">{event.desc}</p>
                    
                    {/* Optional Action Button for Specific Events */}
                    {event.type === 'appointment' && (
                      <button className="mt-3 text-sm font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 transition-colors">
                        View Session Notes <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                      </button>
                    )}
                  </div>
                </div>
              ))}
              
            </div>
          </div>
          
          {/* Load More Button */}
          <div className="border-t border-slate-100 p-4 text-center bg-slate-50">
            <button className="text-sm font-bold text-slate-500 hover:text-teal-600 transition-colors">
              Load Previous Activity...
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}