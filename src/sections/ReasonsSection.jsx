import React from 'react';
import { motion } from 'framer-motion';
import { Flower2 } from 'lucide-react';

const reasons = [
  { id: 1, text: "Your smile heals my worst days." },
  { id: 2, text: "Your voice feels like home." },
  { id: 3, text: "You make ordinary moments magical." },
  { id: 4, text: "The way you look at me makes me feel invincible." },
  { id: 5, text: "You are my safest place in the world." },
  { id: 6, text: "I love the way your mind works." }
];

const ReasonsSection = () => {
  return (
    <section id="reasons" className="relative py-12 md:py-24 px-6">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-script text-vintage-ink mb-4 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]">Reasons I Love You</h2>
          <p className="font-garamond text-vintage-ink/80 italic text-xl">Just a few out of a million</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15, type: "spring" }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10, rotate: index % 2 === 0 ? 2 : -2 }}
              className="relative group p-8 pb-12 vintage-scroll border border-vintage-ink/20 shadow-[0_10px_20px_rgba(0,0,0,0.5)] transition-all duration-300"
            >
              <div className="absolute inset-0 bg-orange-900/5 mix-blend-multiply pointer-events-none rounded-sm"></div>
              
              <div className="relative z-10 flex flex-col h-full items-center text-center">
                <Flower2 className="w-8 h-8 text-wax-red/40 mb-6 group-hover:text-wax-red transition-colors duration-500 drop-shadow-sm" />
                <p className="font-script text-3xl text-vintage-ink leading-relaxed flex-grow">
                  {reason.text}
                </p>
                <div className="mt-8 w-16 h-[1px] bg-vintage-ink/30 group-hover:w-full transition-all duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReasonsSection;
