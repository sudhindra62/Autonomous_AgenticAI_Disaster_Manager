import React from 'react';
import { Activity, Flame, UtilityPole, ArrowRight, Waves, Rocket } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const incidents = [
  { type: 'Earthquake', detail: '7.2 Magnitude', loc: 'San Francisco, CA', severity: 'CRITICAL', color: 'red' },
  { type: 'Tsunami Warning', detail: 'Coastal Zone', loc: 'ETA: 22 Min', severity: 'CRITICAL', color: 'cyan' },
  { type: 'Wildfire', detail: '2,400 Acres', loc: 'Oakland Hills, CA', severity: 'HIGH', color: 'orange' },
  { type: 'Infrastructure Failure', detail: 'Bridge Damage', loc: 'Bay Bridge, CA', severity: 'MEDIUM', color: 'purple' },
];

const agents = [
  { name: 'ResourceAgent', task: 'Allocating Resources' },
  { name: 'RouteAgent', task: 'Optimizing Routes' },
  { name: 'CommsAgent', task: 'Broadcasting Alerts' },
  { name: 'PredictionAgent', task: 'Running Simulations' }
];

const heatData = Array.from({length: 20}).map((_, i) => ({
  x: i,
  y: 20 + Math.sin(i / 3) * 40 + Math.random() * 20
}));

export function LeftPanels() {
  const getIconColor = (color: string) => {
    switch(color) {
      case 'red': return 'text-[#FF4D57] drop-shadow-[0_0_12px_rgba(255,77,87,0.8)]';
      case 'cyan': return 'text-[#00D1FF] drop-shadow-[0_0_12px_rgba(0,209,255,0.8)]';
      case 'orange': return 'text-[#FF9A1F] drop-shadow-[0_0_12px_rgba(255,154,31,0.8)]';
      case 'purple': return 'text-[#D946EF] drop-shadow-[0_0_12px_rgba(217,70,239,0.8)]';
      default: return 'text-white';
    }
  };

  const getPillColor = (severity: string) => {
     if (severity === 'CRITICAL') return 'bg-[#FF4D57]/[0.08] text-[#FF4D57] border-[#FF4D57]/20';
     if (severity === 'HIGH') return 'bg-[#FF9A1F]/[0.08] text-[#FF9A1F] border-[#FF9A1F]/20';
     return 'bg-[#EAB308]/[0.08] text-[#EAB308] border-[#EAB308]/20';
  };

  return (
    <div className="flex flex-col gap-6 h-full pb-2 overflow-y-auto scroll-hide">
      
      {/* Live Incidents */}
      <div className="flex flex-col shrink-0 min-h-0 p-[24px] rounded-[24px] border border-[#1A2642] bg-[#050A15]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden">
        {/* Subtle top glare */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00D1FF]/20 to-transparent"></div>
        
        <div className="flex items-center justify-between mb-5 px-1">
           <h3 className="tracking-[0.12em] uppercase text-[13px] text-white/80 font-semibold">LIVE INCIDENTS</h3>
           <div className="flex items-baseline gap-[6px]">
              <span className="text-[14px] text-[#FF4D57] font-bold">8</span>
              <span className="text-[13px] text-[#00D1FF] font-semibold">Active</span>
           </div>
        </div>
        
        <div className="flex flex-col gap-3 pb-1">
          {incidents.map((inc, i) => (
            <div key={i} className="group shrink-0 rounded-[16px] bg-gradient-to-r from-[rgba(20,25,40,0.4)] to-[rgba(10,15,25,0.4)] border border-[#1F2E4A]/80 p-[12px] px-[16px] hover:border-[#00D1FF]/40 hover:bg-[#0C1629] transition-all duration-300 flex items-center justify-between cursor-pointer relative overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]">
              
              <div className="flex items-center gap-[18px] relative z-10 w-full">
                 <div className="flex items-center justify-center shrink-0">
                    {inc.type === 'Earthquake' ? <Activity className={`w-[26px] h-[26px] ${getIconColor(inc.color)}`} strokeWidth={1.5} /> : 
                     inc.type === 'Tsunami Warning' ? <Waves className={`w-[32px] h-[32px] pl-[6px] ${getIconColor(inc.color)}`} strokeWidth={1.5} /> :
                     inc.type === 'Wildfire' ? <Flame className={`w-[26px] h-[26px] ${getIconColor(inc.color)}`} strokeWidth={1.5} /> : 
                     <UtilityPole className={`w-[26px] h-[26px] ${getIconColor(inc.color)}`} strokeWidth={1.5} />}
                 </div>
                 
                 <div className="flex flex-col justify-center flex-1">
                    <span className="text-[14px] font-medium text-white/95 tracking-wide leading-snug mb-[1px]">{inc.type}</span>
                    <span className="text-[12.5px] text-white/60 font-normal leading-snug">{inc.detail}</span>
                    <span className="text-[12.5px] text-white/40 leading-snug">{inc.loc}</span>
                 </div>
                 
                 <div className="flex flex-col items-end shrink-0 pl-2">
                    <span className={`px-3 py-[6px] rounded-[6px] text-[10px] uppercase font-bold tracking-[0.08em] border ${getPillColor(inc.severity)}`}>
                      {inc.severity}
                    </span>
                 </div>
              </div>

            </div>
          ))}
        </div>
        
        <div className="mt-5">
          <button className="w-full h-[48px] rounded-[16px] text-[13px] text-[#00D1FF] bg-[#00D1FF]/[0.05] hover:bg-[#00D1FF]/[0.1] transition-all border border-[#00D1FF]/20 hover:border-[#00D1FF]/40 flex items-center justify-center gap-2 font-medium shadow-[0_4px_20px_rgba(0,0,0,0.2)] group">
             View All Incidents <ArrowRight className="w-[16px] h-[16px] ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* AI Agent Activity */}
      <div className="flex flex-col shrink-0 p-[22px] px-[24px] rounded-[24px] border border-[#1A2642] bg-[#050A15]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden">
        {/* Subtle top glare */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00D1FF]/20 to-transparent"></div>
        
        <h3 className="tracking-[0.12em] uppercase text-[13px] text-white/80 font-semibold mb-3 px-1 mt-1">AI AGENT ACTIVITY</h3>
        
        <div className="flex flex-col gap-[2px]">
           {agents.map((agent, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-white/[0.03] p-[10px] pl-[6px] rounded-[16px] transition-all">
                 <div className="flex items-center gap-[18px]">
                    <div className="w-[42px] h-[42px] rounded-full bg-[#0A1120] border border-[#1F2E4A]/80 flex items-center justify-center group-hover:border-[#00D1FF]/50 group-hover:bg-[#00D1FF]/5 transition-all shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)]">
                       <Rocket className="w-[18px] h-[18px] text-[#00D1FF]/70 group-hover:text-[#00D1FF] group-hover:drop-shadow-[0_0_8px_rgba(0,209,255,0.8)] transition-all" strokeWidth={2} />
                    </div>
                    <div className="flex flex-col gap-1">
                       <span className="text-[14px] font-medium text-white/95 tracking-wide leading-none">{agent.name}</span>
                       <span className="text-[12px] text-white/40 tracking-wide leading-none">{agent.task}</span>
                    </div>
                 </div>
                 
                 <div className="flex items-center justify-center w-[24px] h-[24px]">
                    <div className="w-[8px] h-[8px] rounded-full bg-[#00FF66] shadow-[0_0_12px_rgba(0,255,102,0.9)]"></div>
                 </div>
              </div>
           ))}
        </div>
        
        <div className="mt-3 pt-4 border-t border-[#1A2642]/50">
          <button className="w-full text-[13px] text-[#00D1FF] hover:text-[#00D1FF]/80 transition-colors flex items-center justify-center gap-1 font-medium group">
             View All Agents <ArrowRight className="w-[16px] h-[16px] ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
      
      {/* Predictive Impact Model */}
      <div className="flex flex-col shrink-0 min-h-[260px] p-[24px] rounded-[24px] border border-[#1A2642] bg-[#050A15]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] relative overflow-hidden group">
        {/* Subtle top glare */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00D1FF]/20 to-transparent"></div>
        
        <h3 className="tracking-[0.12em] uppercase text-[13px] text-white/80 font-semibold z-10 mb-[2px]">PREDICTIVE IMPACT MODEL</h3>
        <span className="text-[10px] text-[#00D1FF]/80 mb-4 font-mono tracking-widest uppercase z-10 font-medium">Simulation: 6 Hour Projection</span>
        
        <div className="flex-1 mt-2 relative w-full overflow-hidden rounded-xl bg-transparent flex items-center justify-center transition-all z-10 group/chart border border-[#1A2642]/60 hover:border-[#FF4D57]/30 shadow-[inset_0_0_40px_rgba(0,0,0,0.3)]">
           <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:16px_16px]" />
           {/* Mock heatmap visual */}
           <div className="w-[110%] h-[110%] opacity-90 -ml-[5%] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={heatData}>
                    <defs>
                       <linearGradient id="colorHeatLeft" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#FF4D57" stopOpacity={1}/>
                          <stop offset="60%" stopColor="#FF9A1F" stopOpacity={0.7}/>
                          <stop offset="100%" stopColor="#00FF66" stopOpacity={0}/>
                       </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="y" stroke="#FF4D57" fillOpacity={1} strokeWidth={2.5} fill="url(#colorHeatLeft)" style={{ filter: "drop-shadow(0 0 15px rgba(255,77,87,0.7))" }} />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
           
           {/* Legend overlay */}
           <div className="absolute left-5 top-5 flex flex-col gap-[14px] justify-start text-[10px] text-white/70 font-semibold tracking-[0.1em] uppercase z-20">
              <div className="flex items-center gap-3"><div className="w-[5px] h-[14px] rounded-full bg-[#FF4D57] shadow-[0_0_12px_rgba(255,77,87,1)]"></div> HIGH</div>
              <div className="flex items-center gap-3"><div className="w-[5px] h-[14px] rounded-full bg-[#FF9A1F] shadow-[0_0_10px_rgba(255,154,31,0.8)]"></div> MEDIUM</div>
              <div className="flex items-center gap-3"><div className="w-[5px] h-[14px] rounded-full bg-[#00FF66] shadow-[0_0_10px_rgba(0,255,102,0.6)]"></div> LOW</div>
           </div>
        </div>
      </div>

    </div>
  );
}

