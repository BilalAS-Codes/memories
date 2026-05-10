import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ThreeBackground from './sections/ThreeBackground';
import Hero from './sections/Hero';
import LoveLetter from './sections/LoveLetter';
import Gallery from './sections/Gallery';
import ReasonsSection from './sections/ReasonsSection';
import SadComfortSection from './sections/SadComfortSection';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Petals from './components/Petals';
import { Heart, Lock, Sparkles } from 'lucide-react';

const HeartTrail = () => {
  const [trails, setTrails] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const newTrail = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 15 + 10,
        rotation: Math.random() * 360,
      };
      setTrails((prev) => [...prev.slice(-15), newTrail]);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <AnimatePresence>
        {trails.map((trail) => (
          <motion.div
            key={trail.id}
            initial={{ opacity: 0.6, scale: 0.5, x: trail.x, y: trail.y, rotate: trail.rotation }}
            animate={{ opacity: 0, scale: 1.5, y: trail.y - 100 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute text-wax-red/30"
            style={{ left: -trail.size / 2, top: -trail.size / 2 }}
          >
            <Heart size={trail.size} fill="currentColor" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 4000);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "11-06-2021") {
      setIsAuthenticated(true);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Ambient Spotlight */}
      <div 
        className="fixed inset-0 pointer-events-none z-[50] opacity-30"
        style={{
          background: `radial-gradient(circle 300px at ${mousePos.x}px ${mousePos.y}px, rgba(253, 251, 247, 0.4), transparent)`
        }}
      />
      
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fdfbf7] border-[10px] border-[#e3d5ca]"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="w-16 h-16 text-wax-red drop-shadow-md" fill="currentColor" />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 font-script text-3xl text-vintage-ink tracking-wider"
            >
              Unsealing our memories...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && !isAuthenticated && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full min-h-screen bg-transparent flex items-center justify-center p-6"
        >
          <div className="film-grain"></div>
          <div className="vignette"></div>
          <div className="fixed inset-0 z-[-1]">
            <ThreeBackground />
          </div>
          
          <motion.div 
            initial={{ y: 30, scale: 0.9 }}
            animate={{ y: 0, scale: 1 }}
            className="w-full max-w-md vintage-scroll p-10 border border-vintage-ink/20 shadow-[0_20px_50px_rgba(0,0,0,0.2)] text-center relative z-10"
          >
            <Lock className="w-12 h-12 text-wax-red mx-auto mb-6 opacity-80" />
            <h1 className="text-4xl font-script text-vintage-ink mb-2">Our Secret Space</h1>
            <p className="font-garamond text-vintage-ink/70 italic text-lg mb-8 leading-relaxed">
              To enter, please type the date when we got into our relationship. <br/>
              <span className="font-bold">(Format: dd-mm-yyyy)</span>
            </p>
            
            <form onSubmit={handleLogin} className="flex flex-col gap-6">
              <div className="relative">
                <input 
                  type="text" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="dd-mm-yyyy"
                  className={`w-full bg-transparent border-b-2 ${error ? 'border-wax-red text-wax-red' : 'border-vintage-ink/30 text-vintage-ink'} outline-none px-4 py-3 text-center font-mono text-xl transition-colors duration-300`}
                />
                <AnimatePresence>
                  {error && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute -bottom-6 left-0 right-0 text-wax-red text-sm font-garamond italic"
                    >
                      Incorrect date, my love. Try again.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
              
              <button 
                type="submit"
                className="mt-4 px-8 py-3 bg-[#e3d5ca] border border-vintage-ink/20 text-vintage-ink font-garamond text-xl italic hover:bg-[#d8c3b1] transition-colors duration-300 shadow-sm"
              >
                Unlock
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}

      {!loading && isAuthenticated && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="relative w-full min-h-screen bg-transparent"
        >
          <HeartTrail />
          <div className="film-grain"></div>
          <div className="scanlines"></div>
          <div className="vignette"></div>
          <div className="fixed inset-0 z-[-1]">
            <ThreeBackground />
          </div>
          <Petals />
          
          <Navbar />
          
          <main className="relative z-10 flex flex-col">
            <Hero />
            <LoveLetter />
            <Gallery />
            <ReasonsSection />
            <SadComfortSection />
          </main>
          
          <Footer />
        </motion.div>
      )}
    </>
  );
}

export default App;
