import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import ConstructionTape from './ConstructionTape';
import CustomCursor from './CustomCursor';

const ConstructionPage: React.FC = () => {
  const [progress, setProgress] = useState(0);

  // Simulate a loading progress
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + Math.random() * 2; // Slower, smoother progress
      });
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center bg-brand overflow-hidden selection:bg-white selection:text-brand">
      
      <CustomCursor />

      {/* Background with Grain Texture */}
      <BackgroundElements />
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Construction Tape - Positioning refined to frame the premium center */}
      <ConstructionTape 
        angle={-3} 
        className="top-[12%] md:top-[10%] opacity-100 border-none shadow-2xl mix-blend-normal" 
        direction="left"
        text="REDUX STUDIO • UNDER CONSTRUCTION •"
      />
      
      <ConstructionTape 
        angle={2} 
        className="bottom-[15%] opacity-100 border-none shadow-2xl mix-blend-normal" 
        direction="right"
        text="REDUX STUDIO • COMING SOON •"
      />

      {/* Main Center Content */}
      <main className="relative z-20 flex flex-col items-center justify-center min-h-screen w-full px-6 py-12">
        
        {/* Content Wrapper for perfect centering */}
        <div className="flex flex-col items-center gap-16 md:gap-20">

          {/* Brand Name - Integrated into flow */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <h1 className="text-lg md:text-xl font-bold tracking-[0.3em] text-white/90 px-6 py-3 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm shadow-lg">
              REDUX STUDIO
            </h1>
          </motion.div>

          {/* Centerpiece */}
          <div className="flex flex-col items-center relative">
              
              {/* Decorative crosshairs */}
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 1 }}
                className="absolute -left-12 -top-12 text-white/20 hidden md:block"
              >
                 <Plus className="w-8 h-8" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 1 }}
                className="absolute -right-12 -bottom-12 text-white/20 hidden md:block"
              >
                 <Plus className="w-8 h-8" />
              </motion.div>

              {/* Massive Modern Typography */}
              <motion.div
                 initial={{ opacity: 0, scale: 0.95, y: 20 }}
                 animate={{ opacity: 1, scale: 1, y: 0 }}
                 transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                 className="text-center relative z-10"
              >
                  <h2 className="text-[12vw] md:text-[9rem] leading-[0.85] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 select-none drop-shadow-2xl">
                      UNDER<br/>
                      <span className="text-white/10 relative">
                          CONST
                          <span className="absolute inset-0 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40">CONST</span>
                      </span>
                      RUCTION
                  </h2>
                  
                  {/* Floating "In Progress" Badge */}
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                    className="absolute -right-1 md:-right-16 top-1 md:top-2 bg-yellow-400 text-black text-[8px] md:text-xs font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-full uppercase tracking-widest rotate-12 shadow-lg z-20"
                  >
                     In Progress
                  </motion.div>
              </motion.div>

              {/* Subtext */}
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="mt-10 text-center text-lg md:text-xl text-white/60 font-light max-w-lg leading-relaxed"
              >
                We are crafting a new digital experience.<br/>
                Something bold is coming.
              </motion.p>

              {/* Minimalist Progress Indicator */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="mt-5 w-full max-w-xs flex flex-col gap-3"
              >
                  <div className="flex justify-between items-end ">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">System Update</span>
                      <span className="text-sm font-mono font-bold text-white tabular-nums">{Math.floor(progress)}%</span>
                  </div>
                  
                  {/* Ultra thin progress line */}
                  <div className="h-[1px] w-full bg-white/10 relative overflow-hidden">
                      <motion.div 
                         className="absolute top-0 left-0 h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]"
                         style={{ width: `${progress}%` }}
                      />
                  </div>
              </motion.div>
          </div>

        </div>

      </main>

      {/* Footer Details */}
      <motion.div 
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 1.2 }}
         className="absolute bottom-8 flex gap-8 text-[10px] text-white/30 uppercase tracking-[0.2em] font-semibold z-20"
      >
         <span>Est. 2025</span>
         <span>•</span>
         <span>Redux Studio</span>
      </motion.div>
    </div>
  );
};

const BackgroundElements: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
       {/* More subtle, premium gradients */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-[20%] w-[80vw] h-[80vw] bg-brand-light rounded-full mix-blend-overlay filter blur-[150px] opacity-30"
      />
      
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }}
      />
    </div>
  );
}

export default ConstructionPage;