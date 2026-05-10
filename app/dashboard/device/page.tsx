"use client";

import { useState } from 'react';

export default function DeviceManager() {
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [calibrationText, setCalibrationText] = useState("Calibrate Sensors");

  const handleCalibrate = () => {
    setIsCalibrating(true);
    setCalibrationText("Testing HRV Optical Sensor...");
    
    setTimeout(() => setCalibrationText("Checking EDA Galvanic Response..."), 1500);
    setTimeout(() => setCalibrationText("Syncing Thermal Baseline..."), 3000);
    setTimeout(() => {
      setCalibrationText("Calibration Complete");
      setTimeout(() => {
        setIsCalibrating(false);
        setCalibrationText("Calibrate Sensors");
      }, 2000);
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-teal-500/30 selection:text-teal-900 pb-12">
      
      {/* Main content pushed down slightly to breathe under the global navbar */}
      <main className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 pt-8 md:pt-12">
        
        {/* Main Hero Device Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 mb-8 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          {/* Decorative background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full blur-3xl -z-10 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>

          <div className="w-40 h-40 bg-slate-50 border-4 border-slate-100 rounded-full flex items-center justify-center flex-shrink-0 relative shadow-inner">
            <svg className="w-16 h-16 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <div className="absolute bottom-2 right-2 w-8 h-8 bg-white rounded-full border border-slate-200 flex items-center justify-center shadow-sm">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-ping absolute opacity-50"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full relative z-10"></div>
            </div>
          </div>

          <div className="flex-grow text-center md:text-left">
            <h1 className="text-3xl font-black text-slate-800 mb-2">Haven-Band Pro</h1>
            <p className="text-slate-500 font-medium mb-6">Firmware v2.4.1 (Up to date)</p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <div className="bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-left">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Battery</p>
                <p className="text-lg font-black text-slate-800">84%</p>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl px-5 py-3 text-left">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Last Sync</p>
                <p className="text-lg font-black text-slate-800">Just now</p>
              </div>
            </div>
          </div>
        </div>

        <h3 className="font-bold text-slate-800 text-lg mb-4 px-2">Active Sensors</h3>

        {/* Sensor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          
          {/* HRV Sensor */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-teal-500 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
              </div>
              <div className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Active</div>
            </div>
            <h4 className="font-bold text-slate-800">Optical HRV</h4>
            <p className="text-sm text-slate-500 mt-1">Measuring heart rate variability to detect physical stress loads.</p>
          </div>

          {/* EDA Sensor */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-teal-500 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <div className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Active</div>
            </div>
            <h4 className="font-bold text-slate-800">EDA Sensor</h4>
            <p className="text-sm text-slate-500 mt-1">Tracking galvanic skin response to identify acute anxiety spikes.</p>
          </div>

          {/* Temperature Sensor */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-teal-500 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
              </div>
              <div className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Active</div>
            </div>
            <h4 className="font-bold text-slate-800">Skin Temperature</h4>
            <p className="text-sm text-slate-500 mt-1">Monitoring thermal changes linked to sleep debt and burnout.</p>
          </div>

        </div>

        {/* Action Controls */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="text-center sm:text-left">
            <h4 className="font-bold text-slate-800">Device Calibration</h4>
            <p className="text-sm text-slate-500">Run a diagnostic to ensure sensors are perfectly aligned.</p>
          </div>
          
          <div className="flex w-full sm:w-auto gap-3">
            <button className="flex-1 sm:flex-none px-6 py-3 rounded-full text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors border border-slate-200">
              Unpair
            </button>
            <button 
              onClick={handleCalibrate}
              disabled={isCalibrating}
              className="flex-1 sm:flex-none w-full sm:w-64 flex justify-center items-center px-6 py-3 rounded-full text-sm font-bold text-white bg-teal-500 hover:bg-teal-600 transition-colors shadow-md shadow-teal-500/20 disabled:bg-slate-800"
            >
              {isCalibrating ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>{calibrationText}</span>
                </div>
              ) : (
                calibrationText
              )}
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}