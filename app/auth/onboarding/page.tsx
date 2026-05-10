"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ComprehensiveIntake() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loadingText, setLoadingText] = useState("");
  const [userChoice, setUserChoice] = useState<"human" | "ai" | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['Racing Thoughts', 'Chest Tightness']);

  const symptomsList = [
    'Racing Thoughts', 'Chest Tightness', 'Brain Fog', 
    'Muscle Tension', 'Nausea', 'Irritability', 'Fatigue'
  ];

  const toggleSymptom = (sym: string) => {
    if (selectedSymptoms.includes(sym)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== sym));
    } else {
      setSelectedSymptoms([...selectedSymptoms, sym]);
    }
  };

  // Fake AI & Hardware processing delays
  useEffect(() => {
    if (step === 2) {
      setLoadingText("Connecting to Haven-Band...");
      const t1 = setTimeout(() => setLoadingText("Syncing biometric baseline..."), 1500);
      const t2 = setTimeout(() => setStep(3), 3500); // Move to Hardware Stats
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }

    if (step === 5) {
      setLoadingText("Synthesizing your biometrics and feelings...");
      const t1 = setTimeout(() => setLoadingText("Mapping relief pathways..."), 1500);
      const t2 = setTimeout(() => setStep(6), 3500); // Move to Validation
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }

    if (step === 8 && userChoice === 'human') {
      setLoadingText("Finding the best clinical expert for your specific needs...");
      const t = setTimeout(() => setStep(9), 3000);
      return () => clearTimeout(t);
    }

    if (step === 8 && userChoice === 'ai') {
      setLoadingText("Preparing your quiet space...");
      const t = setTimeout(() => setStep(9), 2500);
      return () => clearTimeout(t);
    }
  }, [step, userChoice]);

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8 md:p-10 transition-all duration-500 min-h-[500px] flex flex-col justify-center">

        {/* STEP 1: The Open Space */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">Let's start where you are.</h2>
            <p className="text-slate-500 mb-6 leading-relaxed">
              You don't need to use medical terms. Just tell us what your days have felt like lately. What is weighing on you?
            </p>
            
            <textarea 
              rows={4}
              defaultValue="Honestly, I just feel exhausted all the time. Work is piling up, and my chest gets tight. I can't seem to turn my brain off."
              className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-slate-700 leading-relaxed resize-none mb-6 shadow-inner"
            />

            <button 
              onClick={() => setStep(2)}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-full transition-all active:scale-[0.98] shadow-md"
            >
              Share Securely
            </button>
          </div>
        )}

        {/* STEP 2: Hardware Sync Loading */}
        {step === 2 && (
          <div className="flex flex-col items-center justify-center py-12 animate-in zoom-in duration-500 text-center">
            <div className="relative w-20 h-20 mb-8">
              <div className="absolute inset-0 bg-slate-200 rounded-full animate-ping opacity-75"></div>
              <div className="absolute inset-4 bg-slate-800 rounded-full flex items-center justify-center">
                 {/* Watch/Band Icon */}
                 <svg className="w-8 h-8 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
            </div>
            <p className="text-slate-600 font-bold text-lg">{loadingText}</p>
          </div>
        )}

        {/* STEP 3: Hardware Stats Display */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Haven-Band Synced</h2>
            </div>
            <p className="text-slate-500 mb-6">We securely pulled your latest metrics to better understand your physical state.</p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Heart Rate Var (HRV)</p>
                <p className="text-2xl font-black text-orange-500">32<span className="text-sm text-slate-500 font-medium"> ms</span></p>
                <p className="text-xs text-orange-600 font-medium mt-1">↓ Unusually Low</p>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Sleep Quality</p>
                <p className="text-2xl font-black text-slate-800">4.2<span className="text-sm text-slate-500 font-medium"> hrs</span></p>
                <p className="text-xs text-slate-500 font-medium mt-1">Last 48 hours</p>
              </div>
            </div>

            <button onClick={() => setStep(4)} className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-full transition-all">
              Continue
            </button>
          </div>
        )}

        {/* STEP 4: Symptom Check-in */}
        {step === 4 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">Physical Check-in</h2>
            <p className="text-slate-500 mb-6">Your body is holding onto stress. What else are you physically feeling right now? (Select all that apply)</p>
            
            <div className="flex flex-wrap gap-3 mb-8">
              {symptomsList.map((sym, i) => (
                <button 
                  key={i} 
                  onClick={() => toggleSymptom(sym)}
                  className={`px-5 py-3 rounded-full text-sm font-bold transition-all duration-200 border-2 ${
                    selectedSymptoms.includes(sym) 
                    ? 'bg-teal-50 border-teal-500 text-teal-700 shadow-sm' 
                    : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  {sym}
                </button>
              ))}
            </div>

            <button onClick={() => setStep(5)} className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 rounded-full shadow-lg shadow-teal-500/20 transition-all">
              Analyze Profile
            </button>
          </div>
        )}

        {/* STEP 5: AI Processing */}
        {step === 5 && (
          <div className="flex flex-col items-center justify-center py-12 animate-in zoom-in duration-500 text-center">
            <div className="w-16 h-16 border-4 border-teal-100 border-t-teal-500 rounded-full animate-spin mb-6"></div>
            <p className="text-teal-600 font-bold text-lg">{loadingText}</p>
          </div>
        )}

        {/* STEP 6: The Validation */}
        {step === 6 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-50 text-teal-600 mb-6">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-4">Thank you for sharing.</h2>
            <div className="bg-slate-50 rounded-2xl p-6 text-left border border-slate-100 mb-8">
              <p className="text-slate-600 leading-relaxed">
                Based on your metrics, your nervous system is in overdrive—that explains the exhaustion and chest tightness. <strong className="text-slate-800">You are not alone, and this is completely manageable.</strong> Things can absolutely get better. Let's get you some relief.
              </p>
            </div>

            <button onClick={() => setStep(7)} className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 rounded-full shadow-lg shadow-teal-500/20 transition-all">
              Explore My Options
            </button>
          </div>
        )}

        {/* STEP 7: The Reframed Choice */}
        {step === 7 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">How can we support you today?</h2>
            <p className="text-slate-500 mb-8">You are in control. Choose the path that feels right for right now.</p>
            
            <div className="space-y-4">
              {/* Option A: Human Expert */}
              <button 
                onClick={() => { setUserChoice('human'); setStep(8); }}
                className="w-full group text-left bg-white border-2 border-slate-100 hover:border-slate-800 p-6 rounded-2xl transition-all hover:shadow-md flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center flex-shrink-0 group-hover:bg-slate-100 group-hover:text-slate-800 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Connect with a Clinical Expert</h3>
                  <p className="text-slate-500 text-sm mt-1">Let us match you with a verified specialist based on your biometrics.</p>
                </div>
              </button>

              {/* Option B: Immediate AI Relief (Reframed) */}
              <button 
                onClick={() => { setUserChoice('ai'); setStep(8); }}
                className="w-full group text-left bg-white border-2 border-slate-100 hover:border-teal-500 p-6 rounded-2xl transition-all hover:shadow-md flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-500 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Immediate Relief with Haven</h3>
                  <p className="text-slate-500 text-sm mt-1">Enter your private sanctuary for guided breathing and immediate symptom relief.</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* STEP 8: Routing Loading State */}
        {step === 8 && (
          <div className="flex flex-col items-center justify-center py-12 animate-in zoom-in duration-500 text-center">
             <div className="relative w-20 h-20 mb-8">
              <div className="absolute inset-0 bg-teal-200 rounded-full animate-ping opacity-75"></div>
              <div className="absolute inset-2 bg-teal-500 rounded-full flex items-center justify-center">
                 <svg className="w-8 h-8 text-white animate-spin-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
              </div>
            </div>
            <p className="text-teal-600 font-bold text-lg">{loadingText}</p>
          </div>
        )}

        {/* STEP 9: The Resolution */}
        {step === 9 && userChoice === 'human' && (
          <div className="animate-in slide-in-from-bottom-8 duration-700 text-center">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-6">Expert Match Found</h2>
            
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left mb-8 flex items-center gap-4 shadow-sm">
              <div className="w-16 h-16 bg-slate-300 rounded-full flex-shrink-0 overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Dr. Sarah" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Dr. Sarah Ahmed</h3>
                <p className="text-teal-600 text-sm font-medium mb-1">Burnout & Anxiety Specialist</p>
                <div className="flex gap-2 text-xs text-slate-500 mt-2">
                  <span className="bg-white px-2 py-1 rounded border shadow-sm font-bold">98% Match</span>
                  <span className="bg-white px-2 py-1 rounded border shadow-sm">Available Today</span>
                </div>
              </div>
            </div>

            <button onClick={() => router.push('/dashboard')} className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-full shadow-lg transition-all">
              Go To Dashboard
            </button>
          </div>
        )}

        {step === 9 && userChoice === 'ai' && (
          <div className="animate-in slide-in-from-bottom-8 duration-700 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-teal-50 text-teal-500 mb-6 shadow-inner">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Your Sanctuary is Ready</h2>
            <p className="text-slate-500 mb-8">This space is private and secure. Let's start with a gentle grounding exercise to ease that chest tightness.</p>
            
            <button onClick={() => router.push('/dashboard/haven')} className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 rounded-full shadow-lg shadow-teal-500/20 transition-all">
              Enter Haven
            </button>
          </div>
        )}

      </div>
    </div>
  );
}