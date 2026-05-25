import React from 'react';
import { AlertTriangle, Bell, ChevronDown, Menu } from 'lucide-react';

export function TopBar() {
  return (
    <div className="h-[76px] flex items-center justify-between gap-4 w-full bg-[#030914]/80 border border-[#111C35] rounded-[20px] px-6 py-2 shadow-lg backdrop-blur-md">
      
      {/* Brand */}
      <div className="flex items-center gap-6 shrink-0">
        <button className="text-white/60 hover:text-white transition-colors">
           <Menu className="w-6 h-6" />
        </button>
        
        <div className="flex items-center gap-4">
            <div className="flex items-center justify-center relative w-[40px] h-[40px]">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-nexus-cyan drop-shadow-[0_0_8px_rgba(0,209,255,0.8)]">
                   <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                   <circle cx="12" cy="10" r="2.5"></circle>
                </svg>
            </div>
            <div className="flex flex-col justify-center">
                <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="text-white text-[15px] font-bold tracking-[0.05em] leading-none">DISASTER RESPONSE</span>
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-nexus-cyan text-[20px] font-normal tracking-[0.05em] leading-none">NEXUS</span>
                </div>
                <span className="text-white/40 text-[8px] tracking-[0.15em] leading-none uppercase font-bold">AI-Powered. Human-Focused.</span>
            </div>
        </div>
      </div>

      {/* Critical Alert Bar */}
      <div className="flex-1 h-[52px] rounded-[12px] bg-gradient-to-r from-nexus-red/10 via-nexus-red/5 to-transparent border border-nexus-red/30 flex items-center justify-between px-2 shrink-0 max-w-[900px] ml-auto mr-8">
        
        <div className="flex items-center gap-4 pl-2">
            <div className="w-[32px] h-[32px] flex items-center justify-center">
               <AlertTriangle className="text-nexus-red fill-nexus-red/20 w-6 h-6" />
            </div>

            <div className="flex flex-col justify-center leading-tight">
               <span className="text-nexus-red font-sans text-[11px] uppercase font-bold tracking-wider">CRITICAL</span>
               <span className="text-nexus-red font-sans text-[11px] uppercase font-bold tracking-wider">ALERT</span>
            </div>

            <div className="w-px h-8 bg-nexus-red/20 shrink-0 mx-2"></div>

            <div className="flex flex-col justify-center">
                <span className="text-white font-semibold text-[14px] leading-tight tracking-wide mb-0.5">
                   7.2 Magnitude Earthquake Detected
                </span>
                <span className="text-white/60 text-[12px] font-normal leading-tight tracking-wide">
                   San Francisco, CA • 03:47:12 UTC • Aftershocks Expected
                </span>
            </div>
        </div>
        
        <button className="h-[36px] px-5 rounded-[8px] bg-nexus-red/10 hover:bg-nexus-red/20 border border-nexus-red/30 text-white transition-all text-[13px] font-medium shrink-0 flex items-center gap-2">
           View Details <span className="text-white">→</span>
        </button>

      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-6 shrink-0 h-full">
          
          {/* AI System Status */}
          <div className="h-full py-1.5 flex flex-col justify-center px-4 rounded-[12px] border border-nexus-cyan/20 bg-[#0A1120]">
              <span className="text-[9px] text-white/50 tracking-widest uppercase font-semibold mb-1">AI System Status</span>
              <div className="flex items-center gap-2">
                 <span className="text-nexus-green font-mono text-[11px] font-bold tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-nexus-green shadow-[0_0_8px_rgba(0,255,102,0.8)] animate-pulse"></span>
                    ONLINE
                 </span>
              </div>
          </div>

          {/* Notifications */}
          <button className="w-[42px] h-[42px] rounded-full border border-nexus-cyan/20 bg-[#0A1120] flex items-center justify-center relative hover:bg-white/5 transition-colors">
              <Bell className="w-5 h-5 text-white/80" />
              <span className="absolute -top-1 -right-1 w-[18px] h-[18px] rounded-full bg-nexus-red text-white text-[10px] font-bold flex items-center justify-center shadow-redGlow">12</span>
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 cursor-pointer group pl-2">
              <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                 <img src="https://i.pravatar.cc/150?u=a042581f4e29026704z" alt="Commander" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
              </div>
              <div className="flex flex-col">
                 <span className="text-[10px] text-white/60 tracking-wider mb-0.5">Commander</span>
                 <span className="text-[14px] text-white font-medium leading-none">Arjun Patel</span>
              </div>
              <ChevronDown className="w-4 h-4 text-white/40 group-hover:text-white/80 transition-colors ml-2" />
          </div>
      </div>

    </div>
  );
}

