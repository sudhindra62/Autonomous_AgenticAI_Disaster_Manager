import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { GlassCard } from '../ui/GlassCard';

const data = [
  { time: '00:00', load: 30, capacity: 100 },
  { time: '04:00', load: 45, capacity: 100 },
  { time: '08:00', load: 80, capacity: 120 },
  { time: '12:00', load: 140, capacity: 150 },
  { time: '16:00', load: 110, capacity: 150 },
  { time: '20:00', load: 60, capacity: 100 },
  { time: '24:00', load: 40, capacity: 100 },
];

export function PredictiveLoadChart() {
  return (
    <GlassCard className="p-4 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <div>
           <h3 className="text-sm font-mono text-soft-white uppercase tracking-wider">AI Predictive Load</h3>
           <p className="text-[10px] text-neon-cyan font-mono">Resource Network Strain</p>
        </div>
        <div className="flex gap-2">
           <span className="w-2 h-2 rounded-full bg-emergency-red animate-pulse" />
           <span className="text-[10px] font-mono text-emergency-red">LIVE</span>
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-[150px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-neon-cyan)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--color-neon-cyan)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(17,24,39,0.9)', 
                borderColor: 'rgba(0,229,255,0.3)',
                borderRadius: '8px',
                fontFamily: 'monospace',
                fontSize: '12px'
              }}
              itemStyle={{ color: 'var(--color-neon-cyan)' }}
            />
            <Area 
              type="monotone" 
              dataKey="load" 
              stroke="var(--color-neon-cyan)" 
              fillOpacity={1} 
              fill="url(#colorLoad)" 
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
