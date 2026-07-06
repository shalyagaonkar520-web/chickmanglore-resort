import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface SplashProps {
  onFinish: () => void;
}

export const Splash: React.FC<SplashProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 4500); // Transitions to Home/Login after 4.5s
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-between py-16 bg-gradient-to-b from-teal-950 via-teal-900 to-emerald-950 text-white select-none">
      
      {/* Moving Fog/Mist Layers */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-30">
        <motion.div 
          className="absolute top-1/3 left-0 w-[200%] h-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-3xl"
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div 
          className="absolute top-1/2 left-0 w-[200%] h-1/2 bg-gradient-to-r from-transparent via-emerald-100/10 to-transparent blur-2xl"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Spacing Header */}
      <div></div>

      {/* Center Branding Content */}
      <div className="flex flex-col items-center z-20 px-6 text-center">
        {/* Animated Mountain Silhouette (SVG) */}
        <div className="relative w-36 h-24 mb-6">
          <svg className="w-full h-full text-teal-400" viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background mountain */}
            <motion.path 
              d="M10 50 L40 18 L60 38 L80 18 L90 50 Z" 
              fill="rgba(20, 184, 166, 0.15)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
            {/* Midground mountain */}
            <motion.path 
              d="M0 50 L25 10 L50 35 L75 10 L100 50 Z" 
              fill="rgba(16, 185, 129, 0.25)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.3 }}
            />
            {/* Foreground crisp mountain path */}
            <motion.path 
              d="M5 50 L35 5 L65 30 L85 15 L95 50 Z" 
              stroke="#14B8A6" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              fill="url(#mountainGrad)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.5, ease: 'easeInOut', delay: 0.6 }}
            />
            <defs>
              <linearGradient id="mountainGrad" x1="50" y1="5" x2="50" y2="50" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0F766E" stopOpacity="0.8"/>
                <stop offset="1" stopColor="#090F0E" stopOpacity="0.95"/>
              </linearGradient>
            </defs>
          </svg>

          {/* Glowing sunrise light dot */}
          <motion.div 
            className="absolute top-[20%] left-[32%] w-3 h-3 bg-amber-400 rounded-full blur-[2px]"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 0.8] }}
            transition={{ delay: 2, duration: 1.2 }}
          />
        </div>

        {/* Logo Text Reveal */}
        <motion.h1 
          className="text-4xl md:text-5xl font-display font-extrabold tracking-tight mb-2 drop-shadow-md"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          Malanadu Stay
        </motion.h1>

        {/* Tagline */}
        <motion.p 
          className="text-teal-200/90 text-sm md:text-base font-sans tracking-wide uppercase font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.8 }}
        >
          Explore Chikkamagaluru Like Never Before
        </motion.p>
      </div>

      {/* Bottom Loading Progress Indicator */}
      <div className="w-48 flex flex-col items-center gap-3 z-20">
        <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-teal-400 to-emerald-400"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 3.8, ease: 'easeInOut', delay: 0.5 }}
          />
        </div>
        <motion.span 
          className="text-xs text-teal-300/60 font-sans tracking-widest uppercase font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2, delay: 1.5 }}
        >
          Botanical Luxury
        </motion.span>
      </div>
    </div>
  );
};
