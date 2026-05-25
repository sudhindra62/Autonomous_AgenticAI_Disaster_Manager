import React from 'react';
import { 
  LayoutGrid, 
  MapPin, 
  Bell, 
  Target, 
  Users, 
  MessagesSquare, 
  BarChart2, 
  Sparkles, 
  FileText, 
  Settings,
  ShieldAlert
} from 'lucide-react';
import { cn } from '../../lib/utils';

export function Sidebar() {
  const menuItems = [
    { icon: LayoutGrid, label: 'Command Center', active: true },
    { icon: MapPin, label: 'Live Map' },
    { icon: Bell, label: 'Incidents', badge: 8 },
    { icon: Target, label: 'AI Operations' },
    { icon: Users, label: 'Resources' },
    { icon: MessagesSquare, label: 'Communications' },
    { icon: BarChart2, label: 'Analytics' },
    { icon: Sparkles, label: 'Predictive Intel' },
    { icon: FileText, label: 'Reports' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="w-[240px] h-[calc(100vh-170px)] flex flex-col pt-2 gap-4 relative overflow-hidden bg-transparent">
      
      <div className="flex-1 flex flex-col gap-6 w-full overflow-y-auto scroll-hide relative z-10 px-0 mt-2">
        {menuItems.map((item, i) => (
          <button
            key={i}
            className={cn(
              "w-full flex items-center px-4 transition-all duration-300 relative",
              item.active 
                ? "h-[54px] rounded-[16px] gap-[14px] bg-[#00D1FF]/[0.08] border border-[#00D1FF]/50 shadow-[0_0_20px_rgba(0,209,255,0.15)] overflow-hidden" 
                : "h-[38px] gap-[14px] bg-transparent border border-transparent hover:px-5"
            )}
          >
            {item.active && (
               <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#00D1FF] shadow-[0_0_15px_rgba(0,209,255,1)]" />
            )}
            
            <div className={cn("flex flex-shrink-0 items-center justify-center relative z-10", item.active ? "w-[22px] h-[22px] ml-1" : "w-[20px] h-[20px] ml-[5px]")}>
              <item.icon className={cn(
                "w-full h-full",
                item.active ? "text-[#00D1FF] drop-shadow-[0_0_10px_rgba(0,209,255,0.8)]" : "text-white/40 group-hover:text-white/80 transition-colors"
              )} strokeWidth={item.active ? 2 : 1.5} />
            </div>
            
            <span className={cn(
               "text-[13px] tracking-wide flex-1 text-left relative z-10",
               item.active ? "text-[#00D1FF] font-medium" : "text-white/60 font-medium group-hover:text-white/90 transition-colors"
            )}>
              {item.label}
            </span>
            
            {item.badge && (
               <span className="w-[20px] h-[20px] rounded-full bg-[#FF4D57] text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0 shadow-[0_0_12px_rgba(255,77,87,0.6)] z-10 relative">
                 {item.badge}
               </span>
            )}
          </button>
        ))}
      </div>

      {/* Active Mode */}
      <div className="mt-auto px-0 w-full">
         <div className="flex items-center gap-[14px] w-full p-4 rounded-[16px] border border-[#1A2642] bg-[#050A15]/80 backdrop-blur-xl cursor-default shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
            <div className="w-[46px] h-[46px] rounded-full border border-[#00D1FF]/40 bg-transparent flex items-center justify-center relative overflow-hidden flex-shrink-0">
               <Target className="w-[20px] h-[20px] text-[#00D1FF] drop-shadow-[0_0_8px_rgba(0,209,255,0.8)] z-10" strokeWidth={1.5} />
               <div className="absolute inset-0 border-[2px] border-dashed border-[#00D1FF]/30 rounded-full animate-spin-slow"></div>
            </div>
            <div className="flex flex-col text-left">
               <span className="text-[9px] text-white/50 tracking-[0.1em] font-medium uppercase mb-[2px]">Active Mode</span>
               <span className="text-[14px] text-white tracking-[0.05em] font-medium leading-[1.1] mb-[3px]">AUTONOMOUS</span>
               <span className="text-[8px] text-white/40 tracking-widest uppercase font-medium leading-none">AI Agents Active <span className="text-white/60 font-semibold">24/7</span></span>
            </div>
         </div>
      </div>
    </div>
  );
}
