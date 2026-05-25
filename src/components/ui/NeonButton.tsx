import React from 'react';
import { cn } from '../../lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface NeonButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'danger' | 'warning' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function NeonButton({ 
  className, 
  variant = 'primary', 
  size = 'md',
  children,
  ...props 
}: NeonButtonProps) {
  
  const variants = {
    primary: 'border-nexus-cyan text-nexus-cyan hover:bg-nexus-cyan/10 hover:shadow-cyanGlow',
    danger: 'border-nexus-red text-nexus-red hover:bg-nexus-red/10 hover:shadow-redGlow',
    warning: 'border-nexus-yellow text-nexus-yellow hover:bg-nexus-yellow/10 hover:shadow-[0_0_15px_rgba(255,200,87,0.4)]',
    ghost: 'border-transparent text-nexus-white hover:bg-white/5 hover:text-nexus-cyan',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3 text-base font-semibold tracking-wide',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'relative inline-flex items-center justify-center font-mono uppercase tracking-wider',
        'border rounded-md transition-all duration-200',
        'backdrop-blur-sm',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      {variant !== 'ghost' && (
        <span className="absolute inset-0 block rounded-md opacity-0 transition-opacity duration-300 hover:opacity-20 bg-current"></span>
      )}
    </motion.button>
  );
}
