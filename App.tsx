import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import LoginScreen from './components/LoginScreen';
import GlassCard from './components/GlassCard';
import PriceOracleWidget from './components/PriceOracleWidget';
import RadarWidget from './components/RadarWidget';
import SPRStatusWidget from './components/SPRStatusWidget';
import CommandCenterWidget from './components/CommandCenterWidget';
import MapWidget from './components/MapWidget';
import LiveTicker from './components/LiveTicker';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="h-screen w-full relative overflow-hidden bg-black text-white">
      <AnimatePresence>
        {!isAuthenticated && (
          <LoginScreen onLogin={() => setIsAuthenticated(true)} />
        )}
      </AnimatePresence>

      {isAuthenticated && (
        <>
          <LiveTicker />
          
          {/* Scroll Snap Container */}
          <motion.div 
            className="absolute inset-0 h-screen w-full overflow-y-auto snap-y snap-mandatory scroll-smooth"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Section 1: Main Map */}
            <section className="h-screen w-full snap-start pt-20 pb-6 px-4 md:px-6 lg:px-8 flex flex-col relative">
              <header className="flex justify-between items-center mb-6 shrink-0">
                <div>
                  <h1 className="text-2xl font-bold tracking-widest neon-text-prism">
                    PRISM-9
                  </h1>
                  <p className="text-xs font-mono text-prism-blue/70 tracking-widest uppercase">
                    India's Geopolitical SPR Optimizer
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse shadow-[0_0_5px_#39FF14]" />
                    <span className="text-xs font-mono text-neon-green">SYSTEM ONLINE</span>
                  </div>
                  <div className="text-xs font-mono text-white/50 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                    AGENT: 007
                  </div>
                </div>
              </header>

              <div className="flex-1 min-h-0">
                <GlassCard glowColor="prism" delay={0.8} className="h-full w-full p-0 overflow-hidden border-prism-blue/30">
                  <MapWidget />
                </GlassCard>
              </div>
              
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white/30 animate-bounce">
                <div className="text-[10px] font-mono tracking-widest uppercase mb-1 text-center">Scroll for Data</div>
                <svg className="w-4 h-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
            </section>

            {/* Section 2: Data Grid */}
            <section className="h-screen w-full snap-start pt-20 pb-6 px-4 md:px-6 lg:px-8 flex flex-col relative">
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
                <GlassCard title="Price Oracle (LSTM)" glowColor="cyan" delay={0.2} className="flex-1">
                  <PriceOracleWidget />
                </GlassCard>
                <GlassCard title="Geopolitical Radar" glowColor="purple" delay={0.3} className="flex-1">
                  <RadarWidget />
                </GlassCard>
                <GlassCard title="Indian SPR Status" glowColor="green" delay={0.4} className="flex-1">
                  <SPRStatusWidget />
                </GlassCard>
                <GlassCard title="Command Center" glowColor="red" delay={0.5} className="flex-1">
                  <CommandCenterWidget />
                </GlassCard>
              </div>
            </section>
          </motion.div>
        </>
      )}
    </div>
  );
}
