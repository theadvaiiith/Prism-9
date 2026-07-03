import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Maximize2, Minimize2 } from 'lucide-react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  glowColor?: 'cyan' | 'red' | 'green' | 'purple' | 'prism' | 'pink';
  delay?: number;
}

export default function GlassCard({ children, className, title, glowColor = 'cyan', delay = 0 }: GlassCardProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const borderClass = {
    cyan: 'hover:neon-border-cyan',
    red: 'hover:neon-border-red',
    green: 'hover:neon-border-green',
    purple: 'hover:neon-border-purple',
    prism: 'hover:neon-border-prism',
    pink: 'hover:neon-border-pink',
  }[glowColor];

  const textClass = {
    cyan: 'neon-text-cyan',
    red: 'neon-text-red',
    green: 'neon-text-green',
    purple: 'neon-text-purple',
    prism: 'neon-text-prism',
    pink: 'neon-text-pink',
  }[glowColor];

  // Handle animation state to freeze pointer events during transitions
  useEffect(() => {
    if (isMaximized !== undefined) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 400); // Match CSS transition duration
      return () => clearTimeout(timer);
    }
  }, [isMaximized]);

  return (
    <>
      <AnimatePresence>
        {isMaximized && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/80 backdrop-blur-xl" 
            onClick={() => setIsMaximized(false)} 
          />
        )}
      </AnimatePresence>
      
      {/* Placeholder to keep layout intact when maximized */}
      {isMaximized && <div className={cn("hidden lg:block", className)} />}

      <motion.div
        ref={cardRef}
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          layout: { duration: 0.4, ease: [0.175, 0.885, 0.32, 1.275] },
          opacity: { duration: 0.4 },
          y: { type: "spring", stiffness: 300, damping: 25, delay: isMaximized ? 0 : delay }
        }}
        whileHover={!isMaximized ? { 
          y: -5, 
          scale: 1.02,
          transition: { type: "spring", stiffness: 400, damping: 20 }
        } : {}}
        className={cn(
          "glass-panel flex flex-col group will-change-transform",
          borderClass,
          isMaximized ? "map-tile-active fixed inset-[5%] p-8" : "map-tile-minimized relative p-5 overflow-hidden h-full",
          !isMaximized && className
        )}
        style={{
          // Prevent map/svg from re-rendering or capturing events during the snappy transition
          pointerEvents: isAnimating ? 'none' : 'auto'
        }}
      >
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsMaximized(!isMaximized);
          }} 
          className="absolute top-4 right-4 z-20 text-white/30 hover:text-white transition-colors"
        >
          {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        {/* Subtle background gradient based on glow color */}
        <div className={cn(
          "absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none",
          glowColor === 'cyan' && "bg-gradient-to-br from-neon-cyan to-transparent",
          glowColor === 'red' && "bg-gradient-to-br from-neon-red to-transparent",
          glowColor === 'green' && "bg-gradient-to-br from-neon-green to-transparent",
          glowColor === 'purple' && "bg-gradient-to-br from-neon-purple to-transparent",
          glowColor === 'prism' && "bg-gradient-to-br from-prism-blue to-transparent",
          glowColor === 'pink' && "bg-gradient-to-br from-electric-pink to-transparent"
        )} />

        {title && (
          <h2 className={cn("text-xs font-mono font-bold uppercase tracking-widest mb-4", textClass)}>
            {title}
          </h2>
        )}
        <div className="flex-1 relative z-10 h-full w-full">
          {children}
        </div>
      </motion.div>
    </>
  );
}
