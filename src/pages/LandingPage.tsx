import React from 'react';
import { useNavigate } from 'react-router-dom';
import { NeonButton } from '../components/ui/NeonButton';
import { ShieldAlert, Globe, Activity, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-nexus-bg text-nexus-white overflow-hidden relative font-sans">
      
      {/* Background FX */}
      <div className="absolute inset-0 z-0">
         <div className="absolute inset-x-0 inset-y-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(0, 229, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.2) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-nexus-cyan/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-24 h-screen flex flex-col">
        {/* Nav */}
        <nav className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-lg flex items-center justify-center border border-nexus-cyan/50 bg-nexus-panel shadow-cyanGlow">
                <ShieldAlert className="w-5 h-5 text-nexus-cyan" />
             </div>
             <span className="font-mono text-xl tracking-widest font-bold">NEXUS</span>
          </div>
          <div className="flex gap-4">
             <NeonButton variant="ghost" className="hidden sm:flex">Documentation</NeonButton>
             <NeonButton variant="primary" onClick={() => navigate('/command')}>OPERATOR LOGIN</NeonButton>
          </div>
        </nav>

        {/* Hero */}
        <div className="flex-1 flex flex-col justify-center items-center text-center max-w-4xl mx-auto">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
           >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-nexus-yellow/30 bg-nexus-yellow/5 mb-8">
                 <span className="w-2 h-2 rounded-full bg-nexus-yellow animate-pulse" />
                 <span className="text-xs font-mono text-nexus-yellow uppercase tracking-widest">Global Defense Grid Online</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
                 Autonomous AI <br/>
                 <span className="text-transparent bg-clip-text bg-gradient-to-r from-nexus-cyan to-blue-500 block mt-2">
                    Disaster Response
                 </span>
              </h1>
              
              <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                 A futuristic command center powered by agentic intelligence. Predict, coordinate, and mitigate global incidents in real-time with explainable autonomous reasoning.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
                 <NeonButton variant="primary" size="lg" onClick={() => navigate('/command')} className="w-full sm:w-auto">
                    ENTER COMMAND CENTER
                 </NeonButton>
                 <NeonButton variant="ghost" size="lg" className="w-full sm:w-auto">
                    VIEW ACTIVE SIMULATIONS
                 </NeonButton>
              </div>
           </motion.div>
        </div>

        {/* Stats / Features Grid */}
        <motion.div 
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
           {[
             { icon: Globe, label: "Global Coverage", text: "Real-time monitoring across 190+ sovereign territories." },
             { icon: Activity, label: "Predictive Engines", text: "Forecasting structural and systemic failures before they happen." },
             { icon: Zap, label: "Autonomous Dispatch", text: "AI-coordinated multi-agent resource allocation networks." },
           ].map((feature, i) => (
             <div key={i} className="p-6 rounded-xl border border-white/10 bg-nexus-panel/40 backdrop-blur-sm">
                <feature.icon className="w-6 h-6 text-nexus-cyan mb-4" />
                <h3 className="font-mono text-sm tracking-wide mb-2 text-nexus-white">{feature.label}</h3>
                <p className="text-sm text-white/50">{feature.text}</p>
             </div>
           ))}
        </motion.div>
      </div>
    </div>
  );
}
