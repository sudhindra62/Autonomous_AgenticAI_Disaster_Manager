import React from 'react';
import { CloudRain, AlertTriangle, ArrowRight } from 'lucide-react';

export function BottomPanels() {
  return (
    <>
       {/* Evacuation Progress */}
       <div className="glass-panel rounded-[28px] p-6 flex flex-col col-span-1 border border-white/5 bg-[#070F1C]/90">
          <h3 className="tracking-[0.2em] uppercase text-[11px] text-white/50 font-medium mb-5">Evacuation Progress</h3>
          <div className="flex flex-col gap-6 flex-1 justify-center">
             {[
                { name: 'Coastal Zone A', val: 31, color: 'text-nexus-cyan', bg: 'bg-nexus-cyan shadow-[0_0_15px_rgba(0,209,255,0.6)]' },
                { name: 'Coastal Zone B', val: 54, color: 'text-[#FF9A1F]', bg: 'bg-[#FF9A1F] shadow-[0_0_15px_rgba(255,154,31,0.6)]' },
                { name: 'Coastal Zone C', val: 78, color: 'text-[#00FF66]', bg: 'bg-[#00FF66] shadow-[0_0_15px_rgba(0,255,102,0.6)]' },
             ].map((zone, i) => (
                <div key={i} className="flex flex-col gap-2.5">
                   <div className="flex justify-between items-center">
                      <span className="text-white/90 text-[13px] tracking-wide font-medium">{zone.name}</span>
                      <span className={`text-2xl tracking-tighter ${zone.color}`}>{zone.val}%</span>
                   </div>
                   <div className={`h-[4px] w-full bg-[#12243A] rounded-full overflow-hidden shadow-inner`}>
                      <div className={`h-full ${zone.bg}`} style={{ width: `${zone.val}%`, filter: "brightness(1.2)" }}></div>
                   </div>
                </div>
             ))}
          </div>
       </div>
       
       {/* Live Weather Feed */}
       <div className="glass-panel rounded-[28px] p-6 flex flex-col col-span-1 border border-nexus-cyan/20 bg-gradient-to-br from-[#0c1e3a] to-[#061429] shadow-[inset_0_0_40px_rgba(0,209,255,0.05)]">
          <h3 className="tracking-[0.2em] uppercase text-[11px] text-nexus-cyan/60 font-medium mb-1">Live Weather Feed</h3>
          <span className="text-white text-[14px] font-semibold tracking-wide mb-2">San Francisco, CA</span>
          
          <div className="flex justify-between flex-1 items-center mt-1">
             <div className="flex flex-col">
                <span className="text-7xl font-light tracking-tighter text-white leading-none drop-shadow-md">14<span className="text-4xl text-nexus-cyan font-normal">°</span></span>
                <span className="text-[13px] font-semibold text-white/90 mt-3 tracking-wide">Heavy Rain</span>
                <span className="text-[9px] text-nexus-cyan/70 mt-1 font-mono tracking-widest uppercase">WIND: 28 KM/H • HUM: 92%</span>
             </div>
             
             <div className="text-nexus-cyan/90 opacity-90 scale-125 transform translate-x-2 -translate-y-2">
                <CloudRain className="w-20 h-20 drop-shadow-[0_0_25px_rgba(0,209,255,0.8)]" strokeWidth={1} />
             </div>
          </div>
          
          <div className="flex justify-between mt-auto pt-5 border-t border-nexus-cyan/15">
             {['Now', '1PM', '2PM', '3PM', '4PM', '5PM'].map((time, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5">
                   <span className="text-[9px] text-nexus-cyan/60 font-mono tracking-widest">{time}</span>
                   <CloudRain className="w-4 h-4 text-nexus-cyan/80" />
                   <span className="text-[12px] text-white font-medium">{14 + (i%2)}°</span>
                </div>
             ))}
          </div>
       </div>
       
       {/* AI Recommendation */}
       <div className="glass-panel rounded-[28px] p-6 flex flex-col col-span-1 border border-[#FF4D57]/30 bg-gradient-to-br from-[#1c080b] to-[#070F1C] shadow-[inset_0_0_50px_rgba(255,77,87,0.08)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF4D57]/10 blur-[50px] rounded-full pointer-events-none"></div>
          <h3 className="tracking-[0.2em] uppercase text-[11px] text-[#FF4D57]/80 font-medium mb-5 z-10">AI Recommendation</h3>
          
          <div className="flex items-center gap-2.5 mb-5 bg-[#FF4D57]/15 border border-[#FF4D57]/40 px-3.5 py-1.5 rounded-lg inline-flex self-start shadow-[0_0_15px_rgba(255,77,87,0.5)] z-10">
             <AlertTriangle className="w-4 h-4 text-[#FF4D57] drop-shadow-md" />
             <span className="text-[10px] text-[#FF4D57] font-mono uppercase tracking-[0.2em] font-semibold">Priority Action</span>
          </div>
          
          <p className="text-[14px] text-white/95 leading-relaxed mb-6 flex-1 font-medium tracking-wide z-10">
             Immediate evacuation for Coastal Zone A. Tsunami ETA 22 minutes. Allocate additional resources to high-density areas.
          </p>
          
          <button className="w-full py-3.5 bg-gradient-to-r from-nexus-cyan/20 to-nexus-cyan/5 hover:from-nexus-cyan/30 hover:to-nexus-cyan/10 border border-nexus-cyan/40 hover:border-nexus-cyan rounded-[16px] text-[13px] text-nexus-cyan font-bold tracking-[0.2em] transition-all shadow-[0_0_20px_rgba(0,209,255,0.15)] hover:shadow-[0_0_25px_rgba(0,209,255,0.4)] uppercase z-10">
             Execute Plan →
          </button>
       </div>
       
       {/* Command Log */}
       <div className="glass-panel rounded-[28px] p-6 flex flex-col col-span-2 bg-[#070F1C]/90">
          <div className="flex justify-between items-center mb-6">
             <h3 className="tracking-[0.2em] uppercase text-[11px] text-white/50 font-medium">Command Log</h3>
             <span className="text-[10px] uppercase font-bold tracking-widest text-[#00D1FF] flex items-center gap-1.5 cursor-pointer hover:text-white transition-colors">View All <ArrowRight className="w-3.5 h-3.5"/></span>
          </div>
          
          <div className="flex-1 flex flex-col gap-[18px] overflow-y-auto scroll-hide">
             {[
                { time: '03:46:58', act: 'Earthquake detected', sub: 'Magnitude 7.2' },
                { time: '03:47:01', act: 'Tsunami warning issued', sub: 'Coastal regions' },
                { time: '03:47:05', act: 'AI agents activated', sub: 'All systems online' },
                { time: '03:47:10', act: 'Resources reallocated', sub: '12 units deployed' },
                { time: '03:47:12', act: 'Evacuation alert sent', sub: 'Coastal Zone A' },
             ].map((log, i) => (
                <div key={i} className="flex gap-4 text-xs border-l-[3px] border-[#00D1FF]/30 pl-4 py-0.5">
                   <span className="text-[11px] text-[#00D1FF]/80 font-mono tracking-[0.1em] flex-shrink-0 w-[65px] font-medium">{log.time}</span>
                   <div className="flex flex-col gap-1">
                      <span className="text-[13px] font-semibold text-white/95 leading-none tracking-wide truncate">{log.act}</span>
                      <span className="text-[10px] text-white/50 tracking-wide">{log.sub}</span>
                   </div>
                </div>
             ))}
          </div>
       </div>
    </>
  );
}
