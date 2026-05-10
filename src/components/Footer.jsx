import React from 'react';
import { motion } from 'framer-motion';
import { Feather, BookHeart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative py-32 overflow-hidden bg-gradient-to-b from-transparent to-[#e3d5ca] border-t border-vintage-ink/10">
      <div className="absolute inset-0 pointer-events-none opacity-10 mix-blend-multiply">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-wax-red rounded-full blur-[150px]"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <BookHeart className="w-20 h-20 text-wax-red drop-shadow-md" />
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-script text-vintage-ink mb-6 max-w-4xl drop-shadow-sm"
        >
          No matter what happens, you will always be my favorite person in this universe.
        </motion.h2>
        
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          viewport={{ once: true }}
          className="mt-12 px-10 py-4 border border-vintage-ink/30 text-vintage-ink font-garamond text-xl italic hover:bg-vintage-ink/5 transition-all duration-300 flex items-center gap-3 shadow-sm bg-vintage-paper"
        >
          <Feather className="w-5 h-5" />
          Replay Our Story
          <Feather className="w-5 h-5" />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;
