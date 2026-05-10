"use client";

import { useState } from 'react';
import Link from 'next/link';

const specialists = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    specialty: "Cognitive Behavioral Therapy (CBT)",
    focus: ["Burnout", "Panic Disorders", "High-Stress Professionals"],
    rating: 4.9,
    reviews: 124,
    match: 98,
    price: 120,
    availability: "Today",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  },
  {
    id: 2,
    name: "Dr. Marcus Chen",
    specialty: "Clinical Psychologist",
    focus: ["Sleep Hygiene", "Biometric Pattern Analysis"],
    rating: 4.8,
    reviews: 89,
    match: 85,
    price: 150,
    availability: "Tomorrow",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus"
  },
  {
    id: 3,
    name: "Amara Okafor",
    specialty: "Mindfulness & Somatic Coach",
    focus: ["Nervous System Grounding", "Breathwork"],
    rating: 4.9,
    reviews: 210,
    match: 92,
    price: 90,
    availability: "Monday",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amara"
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialty: "Psychiatrist",
    focus: ["Acute Anxiety", "Clinical Intervention"],
    rating: 4.7,
    reviews: 156,
    match: 78,
    price: 200,
    availability: "Today",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James"
  }
];

export default function SpecialistDirectory() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      
      {/* Search & Filter Header */}
      <div className="bg-white border-b border-slate-200 pt-12 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-black text-slate-800 tracking-tight mb-4">Find Your Specialist</h1>
            <p className="text-slate-500 font-medium mb-8">Verified clinical experts synced with your Haven-Band biometric profile.</p>
            
            <div className="relative flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                <input 
                  type="text" 
                  placeholder="Search by specialty or concern..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-slate-50 transition-all font-medium"
                />
              </div>
              <button className="px-8 py-4 bg-slate-800 text-white font-bold rounded-2xl hover:bg-slate-900 transition-all flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
                Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-slate-800">Recommended for You</h2>
          <span className="text-sm font-bold text-teal-600 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
            AI-Match Active
          </span>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {specialists.map((doc) => (
            <div key={doc.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-teal-500 transition-all group relative overflow-hidden">
              
              {/* Match Badge */}
              <div className="absolute top-6 right-6 flex flex-col items-end">
                <div className="text-[10px] font-black uppercase text-teal-600 tracking-widest mb-1">Match Score</div>
                <div className="text-2xl font-black text-teal-500">{doc.match}%</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                {/* Image */}
                <div className="w-24 h-24 rounded-2xl bg-slate-100 flex-shrink-0 overflow-hidden border border-slate-100">
                  <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
                </div>

                {/* Details */}
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-xl text-slate-800">{doc.name}</h3>
                    <div className="flex items-center text-orange-400 text-sm">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                      <span className="font-bold ml-1">{doc.rating}</span>
                      <span className="text-slate-400 ml-1 font-medium">({doc.reviews})</span>
                    </div>
                  </div>
                  <p className="text-teal-600 font-bold text-sm mb-3">{doc.specialty}</p>
                  
                  {/* Focus Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {doc.focus.map((tag, i) => (
                      <span key={i} className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Pricing & Booking */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rate</p>
                      <p className="text-lg font-black text-slate-800">${doc.price}<span className="text-xs font-medium text-slate-500"> / session</span></p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-teal-600 uppercase tracking-wider mb-2">Next Available: {doc.availability}</p>
                      <button className="px-6 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl transition-all shadow-md">
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}