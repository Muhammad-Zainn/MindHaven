import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden w-full bg-slate-50 font-sans selection:bg-teal-500/30 selection:text-teal-900 pb-24">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] max-w-7xl pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-teal-200/40 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-32">
        
        {/* HERO SECTION */}
        <div className="flex flex-col items-center text-center space-y-8 mb-24">
          
          {/* Trust Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-slate-200/60">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">
              HIPAA Compliant & End-to-End Encrypted
            </span>
          </div>

          {/* Main Headline */}
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl font-black text-slate-800 leading-[1.05] tracking-tighter mb-6">
              Predicting wellness. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-blue-500">
                Empowering minds.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
              The first ecosystem that combines biometric wearable tech, predictive AI, and a verified clinical marketplace to stop burnout before it starts.
            </p>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-4">
            <Link 
              href="/auth/onboarding" 
              className="bg-slate-800 hover:bg-slate-900 text-white px-10 py-5 rounded-full font-bold text-lg shadow-xl shadow-slate-900/10 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2 group"
            >
              Establish Your Baseline
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </Link>
            <Link 
              href="/hr-dashboard" 
              className="bg-white hover:bg-slate-50 text-slate-800 px-10 py-5 rounded-full font-bold text-lg border-2 border-slate-200 transition-all hover:border-teal-500 text-center"
            >
              For Employers
            </Link>
          </div>
        </div>

        {/* PILLAR FEATURES SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          
          {/* Pillar 1: Hardware */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-lg hover:border-teal-500/50 transition-all group">
            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-3">Haven-Band Sync</h3>
            <p className="text-slate-500 leading-relaxed font-medium">
              Continuous HRV and EDA monitoring to detect physiological stress spikes before you even feel them consciously.
            </p>
          </div>

          {/* Pillar 2: AI */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-lg hover:border-teal-500/50 transition-all group">
            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-3">Haven Sanctuary</h3>
            <p className="text-slate-500 leading-relaxed font-medium">
              An immersive, on-demand AI space offering tactical grounding exercises (like 4-7-8 breathing) the moment a spike is detected.
            </p>
          </div>

          {/* Pillar 3: Human */}
          <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-lg hover:border-teal-500/50 transition-all group">
            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </div>
            <h3 className="text-2xl font-black text-slate-800 mb-3">Verified Experts</h3>
            <p className="text-slate-500 leading-relaxed font-medium">
              Seamlessly transition from AI triage to a human expert. Our marketplace ranks psychiatrists based on your specific biometric triggers.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}