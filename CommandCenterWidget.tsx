import React from 'react';
import { ShieldAlert, TrendingUp, Clock } from 'lucide-react';

export default function CommandCenterWidget() {
  return (
    <div className="w-full h-full flex flex-col justify-between">
      <div>
        <div className="text-[10px] font-mono text-white/50 mb-2">AI DECISION ENGINE OUTPUT</div>
        
        <div className="bg-neon-green/10 border border-neon-green/30 rounded-xl p-4 flex items-center gap-4 mb-4 shadow-[0_0_15px_rgba(57,255,20,0.1)]">
          <div className="w-12 h-12 rounded-full bg-neon-green/20 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6 neon-text-green" />
          </div>
          <div>
            <div className="text-sm font-mono text-neon-green mb-1">RECOMMENDED ACTION</div>
            <div className="text-xl font-bold tracking-wider text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
              BUY STRATEGICALLY
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black/40 rounded-lg p-3 border border-white/5">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-neon-cyan" />
            <span className="text-xs font-mono text-white/60">DAYS OF COVER</span>
          </div>
          <div className="text-2xl font-bold text-white">74 <span className="text-xs font-normal text-white/40">DAYS</span></div>
        </div>
        
        <div className="bg-black/40 rounded-lg p-3 border border-white/5">
          <div className="flex items-center gap-2 mb-1">
            <ShieldAlert className="w-4 h-4 text-neon-red" />
            <span className="text-xs font-mono text-white/60">RISK EXPOSURE</span>
          </div>
          <div className="text-2xl font-bold text-neon-red">HIGH</div>
        </div>
      </div>
      
      <button className="w-full mt-4 py-3 bg-white/5 hover:bg-neon-green/20 border border-white/10 hover:border-neon-green/50 rounded-xl text-sm font-mono font-bold text-white transition-all duration-300 hover:shadow-[0_0_15px_rgba(57,255,20,0.3)]">
        EXECUTE PROCUREMENT PROTOCOL
      </button>
    </div>
  );
}
