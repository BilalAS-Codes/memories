import React from 'react';
import { motion } from 'framer-motion';

const Petals = () => {
  // Generate random petals
  const petals = Array.from({ length: 20 }).map((_, i) => {
    const randomX = Math.random() * 100; // random start X position
    const randomDelay = Math.random() * 10;
    const randomDuration = 10 + Math.random() * 15;
    const randomScale = 0.5 + Math.random() * 0.8;
    const randomRotate = Math.random() * 360;

    return (
      <motion.div
        key={i}
        className="absolute top-[-5%] w-6 h-6 md:w-8 md:h-8 z-0 pointer-events-none opacity-60 mix-blend-multiply"
        initial={{
          x: `${randomX}vw`,
          y: '-10vh',
          rotate: randomRotate,
          scale: randomScale,
        }}
        animate={{
          y: '110vh',
          x: `${randomX + (Math.random() * 20 - 10)}vw`,
          rotate: randomRotate + 360,
        }}
        transition={{
          duration: randomDuration,
          delay: randomDelay,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-wax-red drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
          <path d="M 100, 10 C 130, 40 180, 80 150, 140 C 130, 180 70, 180 50, 140 C 20, 80 70, 40 100, 10 Z" />
        </svg>
      </motion.div>
    );
  });

  return <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">{petals}</div>;
};

export default Petals;
