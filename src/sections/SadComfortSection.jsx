import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles } from 'lucide-react';

const comfortingMessages = [
  "Take a deep breath, my love. I'm right here with you.",
  "You are so much stronger than you think. I believe in you.",
  "It's okay to feel sad. I love you on your bad days just as much as your good ones.",
  "I'm wrapping my arms around you right now. Close your eyes and feel it.",
  "You are safe with me. Always.",
  "Everything will be okay. We will get through this together."
];

const SadComfortSection = () => {
  const [activeMessage, setActiveMessage] = useState(null);
  const [isExploding, setIsExploding] = useState(false);

  const handleClick = () => {
    setIsExploding(true);
    const randomMsg = comfortingMessages[Math.floor(Math.random() * comfortingMessages.length)];
    setActiveMessage(randomMsg);
    
    setTimeout(() => {
      setIsExploding(false);
    }, 2000);
  };

  return (
    <section id="comfort" className="relative py-16 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-dark-wood via-transparent to-transparent pointer-events-none z-0"></div>
      
      <div className="container mx-auto max-w-3xl relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-8 md:mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-script text-vintage-ink mb-6 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]">When You Feel Sad</h2>
          <p className="font-garamond text-vintage-ink/80 italic text-xl">
            A safe haven illuminated just for you.
          </p>
        </motion.div>

        <div className="relative w-full min-h-[300px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!activeMessage ? (
              <motion.button
                key="btn"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleClick}
                className="relative group px-12 py-6 border border-vintage-ink/20 hover:border-vintage-ink/40 bg-[#fdfbf7] shadow-sm transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-vintage-ink/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }} transition={{ duration: 1.5, repeat: Infinity }}>
                    <Flame className="w-8 h-8 text-wax-red" />
                  </motion.div>
                  <span className="font-garamond italic text-xl tracking-widest text-vintage-ink">Light a Candle</span>
                </div>
              </motion.button>
            ) : (
              <motion.div
                key="msg"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-full p-10 md:p-16 vintage-scroll border-y-8 border-vintage-gold/80 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              >
                <button 
                  onClick={() => setActiveMessage(null)}
                  className="absolute top-4 right-4 text-vintage-ink/50 hover:text-wax-red transition-colors font-garamond italic text-lg"
                >
                  Close
                </button>
                <Flame className="w-8 h-8 text-wax-red mb-6 mx-auto opacity-80" />
                <p className="font-script text-3xl md:text-5xl text-vintage-ink leading-relaxed">
                  "{activeMessage}"
                </p>
                <div className="mt-8 mx-auto w-24 h-[1px] bg-vintage-ink/20"></div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sparks/Candle light and Hearts Animation */}
          <AnimatePresence>
            {isExploding && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                {/* Sparks */}
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={`spark-${i}`}
                    initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      opacity: 0,
                      scale: Math.random() * 2 + 1,
                      x: (Math.random() - 0.5) * 500,
                      y: (Math.random() - 0.5) * -400 - 100, // float upwards
                    }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute"
                  >
                    <Sparkles className="w-6 h-6 text-vintage-gold drop-shadow-[0_0_15px_rgba(247,225,181,0.8)]" fill="currentColor" />
                  </motion.div>
                ))}
                {/* Floating Retro Hearts */}
                {[...Array(10)].map((_, i) => (
                  <motion.div
                    key={`heart-${i}`}
                    initial={{ opacity: 1, scale: 0, x: 0, y: 0, rotate: 0 }}
                    animate={{ 
                      opacity: 0,
                      scale: Math.random() * 1.5 + 0.5,
                      x: (Math.random() - 0.5) * 600,
                      y: (Math.random() - 0.5) * -600 - 50,
                      rotate: (Math.random() - 0.5) * 180,
                    }}
                    transition={{ duration: 3, ease: "easeOut" }}
                    className="absolute text-wax-red opacity-80"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 drop-shadow-lg">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default SadComfortSection;
