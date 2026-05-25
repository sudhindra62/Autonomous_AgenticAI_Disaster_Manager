import React from 'react';
import { Activity, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

export function CenterMapPanel() {
  return (
    <div className="relative rounded-[32px] overflow-hidden glass-panel h-full shadow-panel border border-nexus-cyan/20 bg-[#02050A]">
      
      {/* Background pseudo-map visualization */}
      <div className="absolute inset-0 bg-[#050b14]" />
      
      {/* Deep atmospheric colors */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,59,77,0.15),transparent_50%)] mix-blend-screen pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,209,255,0.1),transparent_55%)] mix-blend-screen pointer-events-none z-0" />

      {/* Grid overlay for map feel */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] dashboard-grid pointer-events-none z-0" />
      
      {/* Geographic/Topology lines (simulated) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0 300 Q 150 250 300 400 T 600 350 T 900 500" fill="none" stroke="#00D1FF" strokeWidth="1" strokeDasharray="5,10" />
            <path d="M -100 500 Q 150 450 400 600 T 800 450" fill="none" stroke="#00D1FF" strokeWidth="0.5" />
            
            {/* Glowing route lines */}
            <path d="M 350 450 L 500 650 L 700 600" fill="none" stroke="#00FF94" strokeWidth="3" filter="drop-shadow(0 0 10px rgba(0,255,148,0.8))" />
            <path d="M 500 650 L 300 750" fill="none" stroke="#00D1FF" strokeWidth="3" filter="drop-shadow(0 0 10px rgba(0,209,255,0.8))" />
            <path d="M 500 650 L 600 800" fill="none" stroke="#FF9A1F" strokeWidth="3" filter="drop-shadow(0 0 10px rgba(255,154,31,0.8))" strokeDasharray="10,5" />
         </svg>
      </div>

      <div className="map-fog z-0 pointer-events-none" />

      {/* Sweeping Radar */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-nexus-cyan/5 z-0 pointer-events-none">
         <div className="absolute inset-0 origin-center animate-[spin_10s_linear_infinite]">
            <div className="absolute top-1/2 left-1/2 w-[400px] h-[2px] bg-gradient-to-r from-nexus-cyan/60 to-transparent shadow-[0_0_15px_rgba(0,209,255,0.8)] transform -translate-y-1/2 origin-left" />
         </div>
      </div>

      {/* Region Labels */}
      <div className="absolute top-[35%] left-[30%] text-[11px] font-mono tracking-[0.2em] text-white/40 uppercase z-10 pointer-events-none drop-shadow-md">Richmond District</div>
      <div className="absolute top-[25%] left-[45%] text-[11px] font-mono tracking-[0.2em] text-white/40 uppercase z-10 pointer-events-none drop-shadow-md">Marina District</div>
      <div className="absolute bottom-[35%] left-[25%] text-[13px] font-mono tracking-[0.2em] text-white/60 uppercase z-10 pointer-events-none drop-shadow-md font-semibold">Daly City</div>
      <div className="absolute top-[35%] right-[25%] text-[13px] font-mono tracking-[0.2em] text-white/60 uppercase z-10 pointer-events-none drop-shadow-md font-semibold">Oakland</div>
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 text-2xl font-bold tracking-wider text-white shadow-black drop-shadow-[0_4px_4px_rgba(0,0,0,1)] z-20 pointer-events-none">San Francisco</div>

      {/* Simulated precise radar effects around the epicenter */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-10 mt-6">
         
         <div className="absolute w-[180px] h-[180px] rounded-full border border-nexus-red/60 shadow-[inset_0_0_20px_rgba(255,59,77,0.3)] animate-ping" style={{ animationDuration: '4s' }} />
         <div className="absolute w-[280px] h-[280px] rounded-full border border-nexus-red/40 animate-ping" style={{ animationDuration: '4s', animationDelay: '0.8s' }} />
         <div className="absolute w-[400px] h-[400px] rounded-full border border-nexus-red/20 animate-ping" style={{ animationDuration: '4s', animationDelay: '1.6s' }} />
         <div className="absolute w-[520px] h-[520px] rounded-full border border-nexus-red/10 animate-pulse" />
         <div className="absolute w-[100px] h-[100px] rounded-full border border-nexus-red/80 shadow-[0_0_30px_rgba(255,59,77,0.6)] animate-pulse" />
         
         {/* Center Epicenter Node */}
         <div className="w-[84px] h-[84px] rounded-full bg-gradient-to-br from-nexus-red-critical to-nexus-red-dark shadow-[0_0_80px_rgba(255,59,77,0.95)] flex items-center justify-center relative inner-border z-20">
            <div className="absolute inset-0 rounded-full border-2 border-white/30 mix-blend-overlay"></div>
            <div className="absolute inset-2 rounded-full border border-white/10"></div>
            <Activity className="text-white w-10 h-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
         </div>
      </div>

      {/* Secondary Incidents */}
      <div className="absolute top-[28%] left-[28%] w-10 h-10 rounded-full bg-nexus-red/20 border border-nexus-red flex items-center justify-center shadow-[0_0_20px_rgba(255,59,77,0.6)] z-20 backdrop-blur-md">
         <Activity className="text-nexus-red w-4 h-4" />
      </div>
      <div className="absolute top-[45%] left-[25%] w-10 h-10 rounded-full bg-nexus-red/20 border border-nexus-red flex items-center justify-center shadow-[0_0_20px_rgba(255,59,77,0.6)] z-20 backdrop-blur-md">
         <Activity className="text-nexus-red w-4 h-4" />
      </div>
      <div className="absolute bottom-[25%] left-[45%] w-12 h-12 rounded-full bg-[#FF9A1F]/20 border border-[#FF9A1F] flex items-center justify-center shadow-[0_0_25px_rgba(255,154,31,0.6)] z-20 backdrop-blur-md pb-0.5">
         <Flame className="text-[#FF9A1F] w-5 h-5" />
      </div>
      <div className="absolute top-[25%] right-[32%] w-14 h-14 rounded-full bg-nexus-cyan/20 border-2 border-nexus-cyan flex items-center justify-center shadow-cyanGlow z-20 backdrop-blur-lg">
         <Activity className="text-nexus-cyan w-6 h-6" />
      </div>

      <div className="absolute top-6 left-6 bg-[#070F1C]/80 border border-white/10 rounded-full px-2 py-1.5 flex items-center backdrop-blur-xl shadow-[0_10px_20px_rgba(0,0,0,0.5)] z-20 gap-1">
         <button className="px-5 py-1.5 rounded-full text-[11px] text-white bg-white/10 font-medium tracking-wide">Map</button>
         <button className="px-5 py-1.5 rounded-full text-[11px] text-white/50 hover:text-white transition-colors font-medium tracking-wide">Satellite</button>
      </div>

      {/* Map Control Tabs */}
      <div className="absolute inset-x-0 bottom-8 flex justify-center z-30 pointer-events-none">
         <div className="bg-[#040B16]/95 backdrop-blur-xl rounded-[20px] border border-white/10 p-1.5 flex gap-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.8)] pointer-events-auto">
            <button className="px-6 py-2.5 rounded-xl text-[11px] font-mono tracking-widest text-nexus-red bg-nexus-red/15 border border-nexus-red/40 transition-all flex items-center gap-2.5 shadow-[0_0_15px_rgba(255,59,77,0.2)] font-semibold uppercase"> 
               <Activity className="w-3.5 h-3.5" /> Incidents
            </button>
            <button className="px-5 py-2.5 rounded-xl text-[11px] font-mono tracking-widest text-white/60 hover:text-nexus-cyan hover:bg-nexus-cyan/10 transition-colors flex items-center gap-2.5 hover:border-nexus-cyan/20 border border-transparent uppercase"> 
               <Activity className="w-3.5 h-3.5" /> Resources
            </button>
            <button className="px-5 py-2.5 rounded-xl text-[11px] font-mono tracking-widest text-nexus-green hover:text-nexus-green bg-nexus-green/5 transition-colors flex items-center gap-2.5 border border-nexus-green/20 uppercase"> 
               <Activity className="w-3.5 h-3.5" /> Routes
            </button>
            <button className="px-5 py-2.5 rounded-xl text-[11px] font-mono tracking-widest text-white/60 hover:text-nexus-cyan hover:bg-nexus-cyan/10 transition-colors flex items-center gap-2.5 hover:border-nexus-cyan/20 border border-transparent uppercase"> 
               <Activity className="w-3.5 h-3.5" /> Weather
            </button>
            <button className="px-5 py-2.5 rounded-xl text-[11px] font-mono tracking-widest text-white/60 hover:text-nexus-cyan hover:bg-nexus-cyan/10 transition-colors flex items-center gap-2.5 hover:border-nexus-cyan/20 border border-transparent uppercase"> 
               <Activity className="w-3.5 h-3.5" /> Population
            </button>
         </div>
      </div>
    </div>
  );
}
