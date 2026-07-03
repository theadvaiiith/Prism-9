import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Fingerprint, Lock, User } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [agentId, setAgentId] = useState('');
  const [passkey, setPasskey] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isHoveringButton, setIsHoveringButton] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    // Simulate authentication delay
    setTimeout(() => {
      onLogin();
    }, 2500);
  };

  return (
    <motion.div 
      className="fixed inset-0 flex items-center justify-center bg-black z-50"
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Ambient background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-prism-blue/10 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        className="glass-panel p-10 w-full max-w-md relative z-10 flex flex-col items-center overflow-hidden will-change-transform"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <AnimatePresence>
          {isAuthenticating && (
            <motion.div
              className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="w-full h-1 bg-prism-blue shadow-[0_0_20px_#00FBFF] absolute top-0"
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
              <div className="text-prism-blue font-mono text-xl tracking-widest animate-pulse drop-shadow-[0_0_8px_rgba(0,251,255,0.8)]">SCANNING...</div>
              <div className="text-white/50 font-mono text-xs mt-2 tracking-widest">VERIFYING BIOMETRICS</div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mb-8 relative">
          {/* Rotating Security Ring */}
          <motion.div 
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-prism-blue border-b-prism-blue opacity-50"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute inset-[-10px] rounded-full border border-transparent border-l-electric-pink border-r-electric-pink opacity-30"
            animate={{ rotate: -360 }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Biometric Hover Pulse */}
          <AnimatePresence>
            {isHoveringButton && !isAuthenticating && (
              <motion.div 
                className="absolute inset-[-20px] rounded-full bg-prism-blue/20 blur-md"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ repeat: Infinity, repeatType: "reverse", duration: 0.8 }}
              />
            )}
          </AnimatePresence>

          <div className="w-24 h-24 rounded-full bg-charcoal/80 flex items-center justify-center border border-prism-blue/30 shadow-[0_0_20px_rgba(0,251,255,0.2)] relative z-10">
            <Fingerprint className="w-12 h-12 neon-text-prism" />
          </div>
        </div>

        <h1 className="text-4xl font-black tracking-[0.3em] mb-2 neon-text-prism">PRISM-9</h1>
        <p className="text-xs font-mono text-prism-blue/70 mb-8 tracking-widest uppercase">Secure Access Gate</p>

        <form onSubmit={handleLogin} className="w-full space-y-6 relative z-10">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-white/40" />
            </div>
            <input
              type="text"
              required
              value={agentId}
              onChange={(e) => setAgentId(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl leading-5 bg-black/50 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-prism-blue focus:border-prism-blue sm:text-sm transition-all font-mono"
              placeholder="AGENT ID"
            />
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-white/40" />
            </div>
            <input
              type="password"
              required
              value={passkey}
              onChange={(e) => setPasskey(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl leading-5 bg-black/50 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-prism-blue focus:border-prism-blue sm:text-sm transition-all font-mono"
              placeholder="ACCESS KEY"
            />
          </div>

          <button
            type="submit"
            disabled={isAuthenticating}
            onMouseEnter={() => setIsHoveringButton(true)}
            onMouseLeave={() => setIsHoveringButton(false)}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-[0_0_15px_rgba(0,251,255,0.3)] text-sm font-bold font-mono text-black bg-prism-blue hover:bg-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-prism-blue transition-all uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Initialize
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
