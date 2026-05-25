import React from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { TopBar } from '../components/layout/TopBar';
import { LeftPanels } from '../components/dashboard/LeftPanels';
import { CenterMapPanel } from '../components/dashboard/CenterMapPanel';
import { RightPanels } from '../components/dashboard/RightPanels';
import { BottomPanels } from '../components/dashboard/BottomPanels';
import { HUDClock } from '../components/ui/HUDClock';

export function CommandCenter() {
  return (
    <div className="h-screen w-screen bg-nexus-bg dashboard-grid flex flex-col overflow-hidden p-6 gap-6 relative">
      
      {/* Ambient Lights */}
      <div className="absolute top-[-10%] left-[-5%] w-[800px] h-[800px] bg-nexus-cyan/10 blur-[180px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-nexus-red/5 blur-[160px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[40%] right-[30%] w-[500px] h-[500px] bg-nexus-cyan/5 blur-[160px] rounded-full pointer-events-none z-0" />

      {/* Top Alert Bar - Full Width */}
      <div className="z-10 relative flex-shrink-0">
        <TopBar />
      </div>

      <div className="flex flex-1 gap-6 overflow-hidden z-10 relative min-h-0">
        {/* Left Sidebar Layout */}
        <div className="h-full flex-shrink-0">
          <Sidebar />
        </div>

        {/* Main Content Layout */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden h-full">
          
          {/* 3-Column Grid */}
          <div className="grid grid-cols-[280px_1fr_300px] xl:grid-cols-[300px_1fr_320px] gap-6 flex-1 overflow-hidden min-h-0">
            <LeftPanels />
            <CenterMapPanel />
            <RightPanels />
          </div>

          {/* Bottom Bar: Multi-panel */}
          <div className="grid grid-cols-[280px_1fr_1fr_1fr_300px] xl:grid-cols-[300px_1fr_1fr_1fr_320px] gap-6 h-[220px] xl:h-[240px] flex-shrink-0">
             <BottomPanels />
          </div>

        </div>
      </div>

      {/* Global Alerts Footer - Full Width */}
      <div className="h-[32px] flex-shrink-0 flex items-center justify-between px-6 bg-gradient-to-r from-nexus-red/10 via-transparent to-transparent border-t border-nexus-red/20 rounded-full z-10 relative">
         <div className="flex items-center gap-6">
            <span className="text-[10px] font-bold tracking-widest text-nexus-red uppercase bg-nexus-red-dark/40 px-3 py-1 rounded-md border border-nexus-red/30 flex-shrink-0">Global Alerts</span>
            <div className="flex items-center gap-8 text-[11px] truncate">
               <span className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-nexus-red shadow-redGlow"></span> Flood Warning • Jakarta, Indonesia</span>
               <span className="flex items-center gap-2 text-white/50"><span className="w-1 h-1 rounded-full bg-nexus-yellow shadow-[0_0_10px_rgba(255,200,87,0.5)]"></span> Cyclone Formation • Bay of Bengal</span>
               <span className="flex items-center gap-2 text-white/50"><span className="w-1 h-1 rounded-full bg-nexus-orange shadow-[0_0_10px_rgba(255,154,31,0.5)]"></span> Wildfire Outbreak • Los Angeles, CA</span>
               <span className="flex items-center gap-2 text-white/50"><span className="w-1 h-1 rounded-full bg-nexus-orange shadow-[0_0_10px_rgba(255,154,31,0.5)]"></span> Heatwave Advisory • Phoenix, AZ</span>
            </div>
         </div>
         <div className="text-[12px] font-mono text-nexus-cyan tracking-widest shadow-cyanGlow flex-shrink-0 ml-4">
            <HUDClock />
         </div>
      </div>

    </div>
  );
}
