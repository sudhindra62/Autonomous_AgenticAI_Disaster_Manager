import React from 'react';
import { cn } from '../../lib/utils';
import { motion, HTMLMotionProps } from 'motion/react';

interface GlassCardProps extends HTMLMotionProps<"div"> {
  active?: boolean;
  pulse?: boolean;
}

export function GlassCard({ className, children, active, pulse, ...props }: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        'relative overflow-hidden rounded-xl border',
        active 
          ? 'bg-dark-slate/80 border-neon-cyan/50 shadow-[0_0_20px_rgba(0,229,255,0.15)]' 
          : 'bg-dark-slate/40 border-neon-cyan/20 shadow-lg',
        'backdrop-blur-xl',
        className
      )}
      {...props}
    >
      {pulse && (
        <div className="absolute inset-0 bg-neon-cyan/5 animate-pulse" />
      )}
      
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-neon-cyan/50" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-neon-cyan/50" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-neon-cyan/50" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-neon-cyan/50" />
      
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </motion.div>
  );
}
