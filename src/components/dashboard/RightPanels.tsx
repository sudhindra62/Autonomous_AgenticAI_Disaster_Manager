import React from 'react';
import { ArrowRight, Link } from 'lucide-react';

export function RightPanels() {
  return (
    <div className="flex flex-col gap-6 overflow-hidden h-full">
      
      {/* Situational Overview */}
      <div className="h-[42%] glass-panel rounded-[28px] p-6 flex flex-col relative items-center justify-center">
        <div className="absolute top-6 left-6 w-full">
           <h3 className="tracking-[0.2em] uppercase text-[11px] text-white/50 font-medium">Situational Overview</h3>
           <span className="text-[9px] text-nexus-cyan/70 block mt-1 font-mono tracking-widest uppercase">Last Updated: 03:47:12 UTC</span>
        </div>
        
        {/* Risk Ring */}
        <div className="relative mt-12 flex items-center justify-center w-full">
           <svg width="200" height="200" className="transform -rotate-90">
             {/* Background ring */}
             <circle
               cx="100"
               cy="100"
               r="80"
               stroke="#12243A"
               strokeWidth="6"
               fill="none"
             />
             {/* Foreground ring */}
             <circle
               cx="100"
               cy="100"
               r="80"
               stroke="#FF3B4D"
               strokeWidth="6"
               fill="none"
               strokeDasharray="502"
               strokeDashoffset="90"
               strokeLinecap="round"
               className="drop-shadow-[0_0_25px_rgba(255,59,77,0.7)]"
             />
           </svg>
           
           <div className="absolute flex flex-col items-center justify-center">
              <span className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-medium leading-none mb-2">Overall Risk Index</span>
              <span className="text-6xl font-light text-white tracking-tighter">9.2</span>
              <span className="text-[10px] text-nexus-red bg-nexus-red/10 border border-nexus-red/20 px-3 py-1 rounded-full mt-2 font-mono tracking-widest font-semibold shadow-[0_0_15px_rgba(255,59,77,0.3)]">CRITICAL</span>
           </div>
        </div>

        {/* Small sparkline chart mockup below the ring */}
        <div className="w-full mt-auto pt-5 flex flex-col items-center px-2">
           <div className="w-full flex items-end h-[36px] gap-[3px]">
              {Array.from({length: 45}).map((_, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-nexus-red/10 via-nexus-red/40 to-nexus-red min-w-[2px] rounded-t-[1px]" style={{ height: `${Math.random() * 60 + (i > 30 ? 40 : 10)}%`}}></div>
              ))}
           </div>
           <div className="flex justify-between w-full text-[9px] text-nexus-cyan/40 font-mono mt-2 tracking-widest">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>24:00</span>
           </div>
        </div>
      </div>

      {/* Resource Status */}
      <div className="h-[58%] glass-panel rounded-[28px] p-6 flex flex-col">
        <div className="flex items-center justify-between mb-6">
           <h3 className="tracking-[0.2em] uppercase text-[11px] text-white/50 font-medium">Resource Status</h3>
           <span className="text-[10px] uppercase font-bold tracking-[0.1em] text-nexus-cyan flex items-center gap-1.5 cursor-pointer hover:text-white transition-colors">View All <ArrowRight className="w-3.5 h-3.5"/></span>
        </div>
        
        <div className="flex-1 flex flex-col gap-7 overflow-y-auto scroll-hide pr-1">
           {[
             { name: 'Search & Rescue Teams', used: 12, total: 45, color: 'bg-nexus-red shadow-redGlow', glow: 'shadow-redGlow' },
             { name: 'Ambulances', used: 23, total: 60, color: 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.6)]', glow: '' },
             { name: 'Helicopters', used: 8, total: 20, color: 'bg-nexus-cyan shadow-cyanGlow', glow: 'shadow-cyanGlow' },
             { name: 'Shelters', used: 34, total: 80, color: 'bg-[#FF4D4D] shadow-redGlow', glow: 'shadow-redGlow' },
           ].map((r, i) => (
              <div key={i} className="flex flex-col gap-2.5">
                 <div className="flex justify-between items-center text-[13px]">
                    <span className="text-white font-medium flex items-center gap-2">
                      {r.name}
                      {i === 0 && <Link className="w-3.5 h-3.5 text-nexus-cyan" strokeWidth={2.5}/>}
                    </span>
                    <span className="text-white font-mono text-xs"><span className="text-white/40">{r.used} / </span>{r.total}</span>
                 </div>
                 <div className="h-[4px] rounded-full bg-[#12243A] overflow-hidden drop-shadow-sm">
                    <div className={`h-full rounded-full ${r.color}`} style={{ width: `${(r.used / r.total) * 100}%` }} />
                 </div>
              </div>
           ))}
           
           <div className="flex flex-col gap-2.5 mt-2">
              <div className="flex justify-between items-center text-[13px]">
                 <span className="text-white font-medium">Medical Supplies</span>
                 <span className="text-white font-mono text-xs">62%</span>
              </div>
              <div className="h-[4px] rounded-full bg-[#12243A] overflow-hidden drop-shadow-sm">
                 <div className={`h-full rounded-full bg-nexus-cyan shadow-cyanGlow`} style={{ width: `62%` }} />
              </div>
           </div>
        </div>
      </div>
      
    </div>
  );
}
