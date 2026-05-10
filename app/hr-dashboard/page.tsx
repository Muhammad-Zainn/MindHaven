"use client";

import Link from 'next/link';

export default function HRDashboard() {
  const departments = [
    { name: "Engineering", risk: "High", score: 42, change: "↓ 12%", trend: "down" },
    { name: "Sales", risk: "Moderate", score: 68, change: "↑ 2%", trend: "up" },
    { name: "Marketing", risk: "Low", score: 85, change: "↑ 5%", trend: "up" },
    { name: "Product", risk: "Moderate", score: 71, change: "↓ 4%", trend: "down" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      
      {/* HR Header */}
      <div className="bg-slate-900 text-white pt-12 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-teal-500 text-[10px] font-black uppercase px-2 py-0.5 rounded">Enterprise Tier</span>
              <span className="text-slate-400 text-sm font-bold">Techryx Corp Pulse</span>
            </div>
            <h1 className="text-4xl font-black tracking-tight">Organization Wellness</h1>
          </div>
          <div className="flex gap-3">
            <button className="bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-xl font-bold transition-all text-sm border border-slate-700">
              Generate Report
            </button>
            <button className="bg-white text-slate-900 hover:bg-slate-100 px-6 py-3 rounded-xl font-bold transition-all text-sm">
              Manage Licenses
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        
        {/* Top Level Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Active Haven-Bands", val: "412 / 500", desc: "82% Adoption Rate" },
            { label: "Avg. Wellness Score", val: "66/100", desc: "Slightly Below Industry Avg" },
            { label: "Burnout Risk Level", val: "MODERATE", desc: "Based on biometric trends" },
            { label: "Marketplace Usage", val: "14%", desc: "Employees booked sessions" },
          ].map((stat, i) => (
            <div key={i} className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{stat.label}</p>
              <p className="text-2xl font-black text-slate-800 mb-1">{stat.val}</p>
              <p className="text-xs text-slate-500 font-medium">{stat.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Department Breakdown */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 text-lg">Departmental Pulse</h3>
              <div className="flex gap-2">
                <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                  <div className="w-2 h-2 bg-teal-500 rounded-full"></div> Anonymized
                </span>
                <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                  <div className="w-2 h-2 bg-slate-200 rounded-full"></div> Real-time
                </span>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Wellness Score</th>
                    <th className="px-6 py-4 text-right">30-Day Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {departments.map((dept, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-800">{dept.name}</td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] font-black px-2 py-1 rounded ${
                          dept.risk === 'High' ? 'bg-red-100 text-red-600' : 
                          dept.risk === 'Moderate' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                        }`}>
                          {dept.risk} RISK
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-slate-700">{dept.score}</span>
                          <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${dept.score < 50 ? 'bg-red-400' : dept.score < 75 ? 'bg-orange-400' : 'bg-teal-500'}`}
                              style={{ width: `${dept.score}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className={`px-6 py-4 text-right font-bold text-sm ${dept.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                        {dept.change}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Insights Sidebar */}
          <div className="space-y-6">
            <div className="bg-teal-900 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500 rounded-full blur-3xl opacity-20 -mr-16 -mt-16"></div>
              <div className="relative z-10">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  Haven Insights
                </h3>
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                    <p className="text-xs font-bold text-teal-300 uppercase mb-1">Burnout Warning</p>
                    <p className="text-sm leading-relaxed">The <span className="font-bold">Engineering</span> team has shown a 12% drop in sleep quality metrics this week.</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                    <p className="text-xs font-bold text-teal-300 uppercase mb-1">Action Suggested</p>
                    <p className="text-sm leading-relaxed">Recommend a mental health workshop or a "No-Meeting Friday" to lower cortisol levels.</p>
                  </div>
                  <button className="w-full bg-teal-500 hover:bg-teal-400 text-slate-900 font-black py-3 rounded-xl transition-all text-sm mt-2">
                    Send Team Announcement
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">Privacy Compliance</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Aggregated (Min. 5 per dept)
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  Anonymized Identities
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  GDPR & HIPAA Compliant
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}