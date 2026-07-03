import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function LiveTicker() {
  const [price, setPrice] = useState(83.50);
  const [inrRate] = useState(93.10);
  const [isUp, setIsUp] = useState(true);

  useEffect(() => {
    // Simulated background refresh interval
    const interval = setInterval(() => {
      const change = (Math.random() - 0.4) * 0.5;
      setPrice(p => {
        const newPrice = p + change;
        setIsUp(newPrice >= p);
        return newPrice;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-1/2 -translate-x-1/2 z-40 bg-black/80 backdrop-blur-md border-b border-x border-white/10 rounded-b-2xl px-6 py-2 flex items-center gap-6 shadow-[0_0_15px_rgba(0,251,255,0.1)] will-change-transform">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-prism-blue animate-pulse shadow-[0_0_5px_#00FBFF]" />
        <span className="text-xs font-mono text-prism-blue tracking-widest">LIVE BRENT</span>
      </div>
      <div className="flex items-center gap-4 font-mono">
        <div className={`flex items-center gap-1 ${isUp ? 'text-neon-green' : 'text-neon-red'}`}>
          {isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="font-bold">${price.toFixed(2)}</span>
        </div>
        <div className="text-white/50 text-sm">|</div>
        <div className={`flex items-center gap-1 ${isUp ? 'text-neon-green' : 'text-neon-red'}`}>
          <span className="font-bold">₹{(price * inrRate).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
