import React from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker
} from 'react-simple-maps';
import { useAppStore } from '../../store/useAppStore';
import { motion, AnimatePresence } from 'motion/react';

// Simplified world topojson URL for react-simple-maps
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export function RealtimeMap() {
  const incidents = useAppStore((state) => state.incidents);
  const activeIncidentId = useAppStore((state) => state.activeIncidentId);
  const setActiveIncident = useAppStore((state) => state.setActiveIncident);

  const getMarkerColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'var(--color-emergency-red)';
      case 'high': return 'var(--color-amber-warning)';
      default: return 'var(--color-neon-cyan)';
    }
  };

  return (
    <div className="w-full h-full relative cursor-crosshair">
      <div className="absolute inset-x-0 inset-y-0 pointer-events-none opacity-20">
         <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(rgba(0, 229, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>
      
      <ComposableMap 
        projectionConfig={{ scale: 180, center: [0, 20] }} 
        className="w-full h-full"
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="rgba(17, 24, 39, 0.7)"
                stroke="rgba(0, 229, 255, 0.2)"
                strokeWidth={0.5}
                style={{
                  default: { outline: 'none' },
                  hover: { fill: 'rgba(0, 229, 255, 0.1)', outline: 'none' },
                  pressed: { outline: 'none' },
                }}
              />
            ))
          }
        </Geographies>

        {incidents.map((incident) => {
          const isActive = activeIncidentId === incident.id;
          const color = getMarkerColor(incident.severity);

          return (
            <Marker 
              key={incident.id} 
              coordinates={[incident.location.lng, incident.location.lat]}
              onClick={() => setActiveIncident(incident.id)}
            >
              <motion.g
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: isActive ? 1.5 : 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className="cursor-pointer"
              >
                {/* Radar pulse for active */}
                {isActive && (
                  <motion.circle
                    r={15}
                    fill={color}
                    initial={{ scale: 0.5, opacity: 0.5 }}
                    animate={{ scale: 3, opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
                
                {/* Core marker */}
                <circle r={isActive ? 6 : 4} fill={color} />
                
                {isActive && (
                   <motion.circle 
                     r={10} 
                     fill="none" 
                     stroke={color} 
                     strokeWidth={1}
                     animate={{ rotate: 360 }}
                     transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                     strokeDasharray="4 2"
                   />
                )}
              </motion.g>
            </Marker>
          );
        })}
      </ComposableMap>

      {/* Cybernetic HUD elements overlay */}
      <div className="absolute top-6 left-6 flex flex-col gap-2 pointer-events-none">
        <div className="flex items-center gap-2 text-xs font-mono text-neon-cyan">
           <svg className="w-4 h-4 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10" strokeWidth="1" strokeDasharray="4 4" /></svg>
           <span>SAT-LINK: ACTIVE</span>
        </div>
        <div className="text-[10px] font-mono text-soft-white/50 tracking-widest leading-none">
           ORBITAL MULTI-SPECTRAL<br/>
           RENDER ENGINE v9.2
        </div>
      </div>
      
    </div>
  );
}
