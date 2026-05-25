import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { GlassCard } from '../ui/GlassCard';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, Flame, Activity, X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { IncidentSeverity } from '../../types';

export function IncidentFeed() {
  const incidents = useAppStore((state) => state.incidents);
  const activeIncidentId = useAppStore((state) => state.activeIncidentId);
  const setActiveIncident = useAppStore((state) => state.setActiveIncident);

  const getIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'wildfire': return <Flame className="w-4 h-4 text-amber-warning" />;
      case 'earthquake': return <Activity className="w-4 h-4 text-emergency-red" />;
      default: return <AlertTriangle className="w-4 h-4 text-neon-cyan" />;
    }
  };

  const getSeverityStyle = (severity: IncidentSeverity) => {
    switch (severity) {
      case 'critical': return 'border-emergency-red bg-emergency-red/5';
      case 'high': return 'border-amber-warning bg-amber-warning/5';
      default: return 'border-neon-cyan bg-neon-cyan/5';
    }
  };

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-mono text-neon-cyan tracking-widest text-sm font-semibold flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
           ACTIVE INCIDENTS
        </h2>
        <span className="text-xs bg-dark-slate/50 px-2 py-1 rounded-sm font-mono border border-white/10">
          COUNT: {incidents.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 scroll-hide flex flex-col gap-3">
        <AnimatePresence>
          {incidents.map((incident) => (
            <motion.div
              key={incident.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onClick={() => setActiveIncident(incident.id)}
              className="cursor-pointer"
            >
              <GlassCard 
                active={activeIncidentId === incident.id}
                className={cn(
                  "p-3 transition-colors border-l-4",
                  getSeverityStyle(incident.severity),
                  activeIncidentId === incident.id && "pulse"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    {getIcon(incident.type)}
                    <span className="font-mono text-xs font-bold text-soft-white">{incident.id}</span>
                  </div>
                  <span className="text-[10px] text-white/50 font-mono">
                    {new Date(incident.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                
                <h4 className="text-sm font-medium mb-1 line-clamp-1">{incident.title}</h4>
                
                {incident.aiConfidence && (
                   <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2">
                      <span className="text-[10px] font-mono text-white/40">AI CONFIDENCE:</span>
                      <div className="flex items-center gap-1">
                         <div className="w-16 h-1.5 bg-dark-slate rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-neon-cyan" 
                              style={{ width: `${incident.aiConfidence * 100}%` }}
                            />
                         </div>
                         <span className="text-[10px] font-mono text-neon-cyan drop-shadow-[0_0_2px_rgba(0,229,255,0.8)]">
                           {Math.round(incident.aiConfidence * 100)}%
                         </span>
                      </div>
                   </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
