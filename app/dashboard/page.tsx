"use client";

import Link from 'next/link';

export default function MainDashboard() {
  // Fake chart data for the pitch
  const hrvData = [
    { day: 'Mon', value: 45, status: 'normal' },
    { day: 'Tue', value: 42, status: 'normal' },
    { day: 'Wed', value: 48, status: 'normal' },
    { day: 'Thu', value: 38, status: 'low' },
    { day: 'Fri', value: 35, status: 'low' },
    { day: 'Sat', value: 30, status: 'danger' },
    { day: 'Today', value: 32, status: 'danger' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-12">
      
      {/* Dashboard Header */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">Welcome back, Zain.</h1>
            <p className="text-slate-500 font-medium mt-1">Here is your biometric overview for today.</p>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-full border border-slate-200">
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-bold text-slate-700">Haven-Band Connected</span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        
        {/* INTERVENTION ALERT (The Hook for Haven AI) */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 mt-1">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-1">Elevated Stress Pattern Detected</h2>
              <p className="text-orange-800/80 font-medium leading-relaxed">
                Your HRV has dropped 30% below your baseline over the last 48 hours, and your EDA sensor shows acute physical tension. 
              </p>
            </div>
          </div>
          <Link 
            href="/dashboard/haven" 
            className="w-full md:w-auto whitespace-nowrap bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full transition-all shadow-lg shadow-orange-500/20 text-center"
          >
            Enter Haven Sanctuary
          </Link>
        </div>

        {/* BIOMETRICS & CHARTS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main HRV Chart */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="font-bold text-slate-800 text-lg">Heart Rate Variability (HRV)</h3>
                <p className="text-sm text-slate-500">7-Day Trend</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-black text-slate-800">32<span className="text-lg font-medium text-slate-500">ms</span></p>
                <p className="text-sm font-bold text-orange-500">↓ 14ms from average</p>
              </div>
            </div>

            {/* Fake CSS Bar Chart */}
            <div className="h-48 flex items-end justify-between gap-2 sm:gap-4 mt-4">
              {hrvData.map((data, i) => (
                <div key={i} className="flex flex-col items-center w-full group">
                  <div className="w-full relative flex justify-center flex-col items-center h-40 justify-end">
                    {/* Tooltip on hover */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 bg-slate-800 text-white text-xs font-bold py-1 px-2 rounded">
                      {data.value}ms
                    </div>
                    {/* The Bar */}
                    <div 
                      className={`w-full max-w-[40px] rounded-t-lg transition-all duration-500 ${
                        data.status === 'normal' ? 'bg-teal-200 group-hover:bg-teal-300' : 
                        data.status === 'low' ? 'bg-orange-300 group-hover:bg-orange-400' : 
                        'bg-red-400 group-hover:bg-red-500'
                      }`}
                      style={{ height: `${(data.value / 60) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-bold text-slate-400 mt-3">{data.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Stats */}
          <div className="flex flex-col gap-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex-grow">
              <h3 className="font-bold text-slate-800 mb-1">Sleep Debt</h3>
              <p className="text-sm text-slate-500 mb-4">Cumulative last 3 days</p>
              <p className="text-4xl font-black text-slate-800 mb-2">4.5<span className="text-xl font-medium text-slate-500">hrs</span></p>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-red-400 w-[60%]"></div>
              </div>
            </div>

            <div className="bg-slate-800 rounded-3xl p-6 shadow-sm flex-grow text-white">
              <h3 className="font-bold text-white mb-1">Clinical Match</h3>
              <p className="text-sm text-slate-400 mb-4">Based on your baseline</p>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-slate-600 rounded-full overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Doctor" />
                </div>
                <div>
                  <p className="font-bold text-sm">Dr. Sarah Ahmed</p>
                  <p className="text-xs text-teal-400">98% Match</p>
                </div>
              </div>
              <Link href="/directory" className="block w-full py-2 border border-slate-600 hover:bg-slate-700 text-center rounded-xl text-sm font-bold transition-colors">
                Book Session
              </Link>
            </div>
          </div>
        </div>

        {/* NAVIGATION CONTROL CENTER */}
        <div>
          <h3 className="font-bold text-slate-800 text-lg mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            
            <Link href="/dashboard/panic" className="bg-white border border-slate-200 hover:border-teal-500 p-6 rounded-2xl shadow-sm transition-all group text-center">
              <div className="w-12 h-12 mx-auto bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
              </div>
              <h4 className="font-bold text-slate-800 text-sm">Panic</h4>
            </Link>

            <Link href="/dashboard/device" className="bg-white border border-slate-200 hover:border-teal-500 p-6 rounded-2xl shadow-sm transition-all group text-center">
              <div className="w-12 h-12 mx-auto bg-slate-100 text-slate-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h4 className="font-bold text-slate-800 text-sm">Device Setup</h4>
            </Link>

            <Link href="/dashboard/history" className="bg-white border border-slate-200 hover:border-teal-500 p-6 rounded-2xl shadow-sm transition-all group text-center">
              <div className="w-12 h-12 mx-auto bg-slate-100 text-slate-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              </div>
              <h4 className="font-bold text-slate-800 text-sm">Clinical History</h4>
            </Link>

            <Link href="/directory" className="bg-white border border-slate-200 hover:border-teal-500 p-6 rounded-2xl shadow-sm transition-all group text-center">
              <div className="w-12 h-12 mx-auto bg-slate-100 text-slate-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <h4 className="font-bold text-slate-800 text-sm">Marketplace</h4>
            </Link>

          </div>
        </div>

      </main>
    </div>
  );
}