"use client";

import { useState } from 'react';

export default function ProfileSettings() {
  // Toggle states for the privacy settings
  const [encryption, setEncryption] = useState(true);
  const [employerShare, setEmployerShare] = useState(true);
  const [smartMatch, setSmartMatch] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-teal-500/30 selection:text-teal-900 pb-12">
      
      {/* Increased top padding (pt-8 md:pt-12) to breathe nicely under the global navbar */}
      <main className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 pt-8 md:pt-12 space-y-8">
        
        {/* Profile Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white shadow-md flex-shrink-0 overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Zain" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="flex-grow text-center md:text-left">
            <h1 className="text-2xl font-black text-slate-800">Zain</h1>
            <p className="text-slate-500 font-medium mb-3">zain@techryx.com</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              <span className="bg-teal-50 text-teal-600 border border-teal-100 text-xs font-bold px-3 py-1 rounded-md">Premium Member</span>
              <span className="bg-slate-100 text-slate-600 border border-slate-200 text-xs font-bold px-3 py-1 rounded-md">Haven-Band Registered</span>
            </div>
          </div>
          <div className="w-full md:w-auto">
            <button className="w-full md:w-auto px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors text-sm">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Data & Privacy Section (The Pitch Highlight) */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
            <h2 className="text-xl font-bold text-slate-800">Privacy & Compliance</h2>
          </div>
          
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
            
            {/* Toggle 1: Encryption */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  End-to-End Biometric Encryption
                  <span className="bg-green-100 text-green-700 text-[10px] uppercase font-black px-2 py-0.5 rounded">HIPAA Required</span>
                </h3>
                <p className="text-sm text-slate-500 mt-1">Your biometric data is encrypted locally on your Haven-Band before hitting our servers.</p>
              </div>
              <button 
                onClick={() => setEncryption(!encryption)}
                className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${encryption ? 'bg-teal-500' : 'bg-slate-200'}`}
              >
                <span className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${encryption ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Toggle 2: Employer Sharing */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-800">Share Anonymized Baseline with Employer</h3>
                <p className="text-sm text-slate-500 mt-1">Allows your company HR to see aggregated, 100% anonymous department stress levels.</p>
              </div>
              <button 
                onClick={() => setEmployerShare(!employerShare)}
                className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${employerShare ? 'bg-teal-500' : 'bg-slate-200'}`}
              >
                <span className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${employerShare ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Toggle 3: Marketplace Matchmaking */}
            <div className="p-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-800">Smart Clinical Matchmaking</h3>
                <p className="text-sm text-slate-500 mt-1">Allow Haven AI to use your triggers to recommend the best verified psychiatrists.</p>
              </div>
              <button 
                onClick={() => setSmartMatch(!smartMatch)}
                className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${smartMatch ? 'bg-teal-500' : 'bg-slate-200'}`}
              >
                <span className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${smartMatch ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

          </div>
        </div>

        {/* Danger Zone */}
        <div className="pt-6">
          <button className="text-red-500 font-bold text-sm hover:text-red-600 transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            Delete Account & Erase Medical Data
          </button>
        </div>

      </main>
    </div>
  );
}