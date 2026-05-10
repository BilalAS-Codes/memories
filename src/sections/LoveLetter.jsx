import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollText, X, Heart } from 'lucide-react';

const LoveLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="relative min-h-[60vh] md:min-h-screen flex items-center justify-center py-12 md:py-20 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-wood/50 to-transparent pointer-events-none"></div>
      
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-script text-vintage-ink mb-4 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]">A Letter For You</h2>
          <p className="font-garamond text-xl text-vintage-ink/80 italic">Because some words belong on paper.</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed"
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="relative w-48 h-64 md:w-64 md:h-80 cursor-pointer group"
              onClick={() => setIsOpen(true)}
            >
              {/* Locket Chain */}
              <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-1 h-[100px] bg-gradient-to-b from-transparent to-vintage-gold/50"></div>
              
              {/* The Golden Locket */}
              <motion.div 
                animate={{ rotateY: [0, 10, 0, -10, 0], y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full bg-gradient-to-br from-[#d4af37] via-vintage-gold to-[#8a6d3b] rounded-[40%_40%_45%_45%] shadow-[0_20px_50px_rgba(0,0,0,0.3),inset_0_0_20px_rgba(255,255,255,0.4)] border-2 border-[#8a6d3b] relative overflow-hidden"
              >
                {/* Locket Engraving */}
                <div className="absolute inset-4 border border-[#8a6d3b]/30 rounded-[35%_35%_40%_40%] flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 mb-4 opacity-40">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#8a6d3b]">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </div>
                  <span className="font-script text-2xl md:text-3xl text-[#5c4a27] opacity-70">Forever</span>
                  <span className="font-script text-2xl md:text-3xl text-[#5c4a27] opacity-70">Us</span>
                </div>

                {/* Shimmer Effect */}
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                />
              </motion.div>

              {/* Interaction Hint */}
              <motion.div 
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-12 left-0 right-0 text-center font-garamond italic text-vintage-ink/60 text-lg"
              >
                Click to Open My Heart
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0, scale: 0.8, rotateX: -20, height: 0 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, height: "auto" }}
              exit={{ opacity: 0, scale: 0.8, height: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="relative w-full max-w-2xl vintage-scroll p-8 md:p-16 border-y-8 border-vintage-gold/80 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 text-vintage-ink/50 hover:text-wax-red transition-colors z-20"
              >
                <X className="w-8 h-8" />
              </button>

              {/* Vintage Botanical Rose Watermark */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none z-0 mix-blend-multiply w-64 h-64 md:w-96 md:h-96">
                <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-vintage-ink">
                  <path d="M50 80 C 45 70 30 65 30 50 C 30 35 45 35 50 40 C 55 35 70 35 70 50 C 70 65 55 70 50 80 Z" />
                  <path d="M50 80 L 50 95 M 45 88 L 50 85 M 55 92 L 50 90" stroke="currentColor" strokeWidth="2" fill="none" />
                  <circle cx="50" cy="45" r="15" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                </svg>
              </div>
              
              <div className="font-mono text-vintage-ink text-lg md:text-xl leading-relaxed space-y-6 pt-4 px-4 overflow-hidden relative z-10">
                <motion.div
                  initial={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
                  animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
                  transition={{ duration: 6, ease: "linear", delay: 1 }}
                >
                  <p className="font-script text-4xl mb-8 border-b border-vintage-ink/20 pb-4">My dearest love,</p>
                  <p className="typing-line">
                    I know recently everything has been a lot for you, and I am so sorry for all the stress and hard times you've had to face. I want you to know how truly valuable and precious you are to me. You mean the absolute world to me.
                  </p>
                  <p className="typing-line">
                    Please be strong. I know it's tough right now, but everything will be alright soon. I am always here for you, standing by your side through every storm.
                  </p>
                  <p className="typing-line">
                    I love you forever and ever. Please do not doubt it for a second. I will prove it to you one day, and I promise to make you the happiest person alive.
                  </p>
                  <div className="pt-12 flex flex-col items-end text-3xl pb-8 font-script">
                    <span>Forever yours,</span>
                    <span className="mt-4 font-bold text-wax-red border-t border-wax-red/20 pt-2">Your Love</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default LoveLetter;
