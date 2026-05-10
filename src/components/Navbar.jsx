import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Disc3 } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#fdfbf7]/90 backdrop-blur-md shadow-md border-b border-vintage-ink/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Disc3 className="w-6 h-6 text-wax-red animate-[spin_4s_linear_infinite]" />
          <span className="font-script text-3xl font-bold text-vintage-ink">Forever Us</span>
        </div>
        
        <div className="hidden md:flex gap-8">
          {['Letter', 'Memories', 'Reasons', 'Comfort'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="font-garamond text-xl text-vintage-ink/70 hover:text-wax-red transition-colors italic tracking-wide"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
