import React from 'react';
import { motion, Variants } from 'framer-motion';

const AnimatedLogo: React.FC = () => {
  const letters = "redux".split("");
  
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    })
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      }
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      }
    }
  };

  return (
    <div className="flex flex-col items-center select-none">
      {/* "redux" part */}
      <motion.div 
        className="flex items-end relative"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            variants={child}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter text-white relative z-10 leading-none"
            style={{
              // Special styling for the logo feel
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {letter}
            
            {/* The sparkle detail on 'd' or 'u' simulated */}
            {letter === 'd' && (
               <motion.div 
                 initial={{ scale: 0, rotate: -45 }}
                 animate={{ scale: 1, rotate: 0 }}
                 transition={{ delay: 1, duration: 0.5, type: 'spring' }}
                 className="absolute -top-1 -right-2 w-4 h-4 md:w-6 md:h-6 bg-white rounded-full flex items-center justify-center"
               >
                 <div className="w-full h-full bg-brand rounded-full scale-[0.6] animate-pulse" />
               </motion.div>
            )}
          </motion.span>
        ))}
      </motion.div>

      {/* "STUDIO" part */}
      <motion.div
        initial={{ opacity: 0, letterSpacing: "0em" }}
        animate={{ opacity: 1, letterSpacing: "0.2em" }}
        transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
        className="text-white text-lg md:text-2xl font-light mt-1 ml-1"
      >
        STUDIO
      </motion.div>
    </div>
  );
};

export default AnimatedLogo;