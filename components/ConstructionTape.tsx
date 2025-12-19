import React from 'react';
import { motion } from 'framer-motion';

interface ConstructionTapeProps {
  text?: string;
  direction?: 'left' | 'right';
  className?: string;
  angle?: number;
}

const ConstructionTape: React.FC<ConstructionTapeProps> = ({ 
  text = "UNDER CONSTRUCTION • DO NOT CROSS • WORK IN PROGRESS •", 
  direction = 'left',
  className = "",
  angle = 0
}) => {
  
  // Duplicate text enough times to fill width and allow scrolling
  const content = Array(20).fill(text).join(" ");

  return (
    <div 
      className={`absolute w-[200%] overflow-hidden bg-[#fbbf24] text-black py-3 border-y-4 border-black shadow-lg flex items-center ${className}`}
      style={{
        transform: `rotate(${angle}deg) translateX(-25%)`, // translateX centers the 200% width somewhat
        zIndex: 5
      }}
    >
      <motion.div
        className="whitespace-nowrap font-black text-lg tracking-widest uppercase flex gap-4"
        animate={{
          x: direction === 'left' ? ["0%", "-50%"] : ["-50%", "0%"]
        }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity
        }}
      >
        <span className="px-4">{content}</span>
      </motion.div>
    </div>
  );
};

export default ConstructionTape;