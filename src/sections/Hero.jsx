import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const quoteRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(quoteRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 2, ease: "power3.out", delay: 2 }
    );
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] bg-vintage-gold/20 rounded-full blur-[150px] pointer-events-none mix-blend-multiply"></div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[30vw] md:h-[30vw] bg-wax-red/10 rounded-full blur-[120px] pointer-events-none mix-blend-multiply"></div>
      
      {/* Floating Decorative Polaroids */}
      <motion.div 
        animate={{ y: [0, -40, 0], rotate: [-5, 5, -5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[10%] w-32 h-40 bg-white p-2 shadow-xl border border-black/5 rotate-[-10deg] hidden lg:block opacity-40"
      >
        <div className="w-full h-[80%] bg-[#e3d5ca] flex items-center justify-center">
          <Heart className="w-8 h-8 text-wax-red/30" />
        </div>
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, 40, 0], rotate: [5, -5, 5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] right-[10%] w-40 h-48 bg-white p-2 shadow-xl border border-black/5 rotate-[12deg] hidden lg:block opacity-40"
      >
        <div className="w-full h-[80%] bg-[#e3d5ca] flex items-center justify-center">
          <Sparkles className="w-10 h-10 text-vintage-gold/30" />
        </div>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        {/* Vintage Record Player Element */}
        <motion.div
          initial={{ scale: 0, opacity: 0, rotateZ: -90 }}
          animate={{ scale: 1, opacity: 1, rotateZ: 0 }}
          transition={{ duration: 1.5, type: 'spring', bounce: 0.3 }}
          className="mb-10 relative group"
        >
          {/* Floating Hearts */}
          <motion.div
            animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -left-8 text-wax-red z-30 opacity-80"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 drop-shadow-md">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
          <motion.div
            animate={{ y: [0, -15, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-4 -right-4 text-wax-red z-30 opacity-60"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 drop-shadow-md">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>

          <div className="relative z-10 w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-[#e3d5ca] bg-[#111] shadow-[0_10px_30px_rgba(0,0,0,0.3),inset_0_0_20px_rgba(0,0,0,1)] flex items-center justify-center animate-[spin_4s_linear_infinite]">
            {/* Record Grooves */}
            <div className="absolute inset-2 rounded-full border border-white/5"></div>
            <div className="absolute inset-4 rounded-full border border-white/5"></div>
            <div className="absolute inset-6 rounded-full border border-white/5"></div>
            <div className="absolute inset-8 rounded-full border border-white/5"></div>
            <div className="absolute inset-10 rounded-full border border-white/5"></div>

            {/* Record Label */}
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-wax-red flex items-center justify-center border-2 border-vintage-gold shadow-inner relative">
              <div className="w-2 h-2 rounded-full bg-[#fdfbf7] z-20"></div>
              {/* Spinning reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 rounded-full"></div>
            </div>
          </div>
          {/* Stylized tonearm */}
          <div className="absolute -right-4 top-4 w-4 h-24 bg-gradient-to-b from-gray-300 to-gray-500 rounded-full origin-top transform rotate-[30deg] group-hover:rotate-[40deg] transition-transform duration-500 shadow-xl z-20">
            <div className="absolute bottom-0 -left-2 w-6 h-8 bg-zinc-600 rounded-sm"></div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-6xl md:text-8xl font-script text-vintage-ink mb-8 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]"
        >
          Forever Us
        </motion.h1>

        <div className="w-24 h-[1px] bg-vintage-gold/50 mb-10"></div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.5 }}
          className="max-w-2xl mx-auto"
        >
          <p ref={quoteRef} className="text-2xl md:text-3xl font-garamond text-vintage-ink/80 mb-8 md:mb-12 italic leading-relaxed drop-shadow-sm">
            "Every love story is beautiful, but ours is my favorite."
          </p>
        </motion.div>

        <motion.a
          href="#letter"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 vintage-border bg-vintage-paper text-vintage-ink font-garamond text-xl italic  transition-all duration-300 shadow-[0_5px_15px_rgba(0,0,0,0.1)]"
        >
          Unseal the Letter
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
