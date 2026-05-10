import React from 'react';
import { motion } from 'framer-motion';
import { Flower2, Heart } from 'lucide-react';

const memories = [
  {
    id: 1,
    text: "I remember that day of the freshers day when you gave me a flower. Our first talk was on 26-08-2019.",
    rotate: -2,
  },
  {
    id: 2,
    text: "I remember the first time when I asked you about will you marry me on 20th October 2019.",
    rotate: 3,
  },
  {
    id: 3,
    text: "I remember that day when we first shook our hands on 25-09-2020.",
    rotate: -1,
  },
  {
    id: 4,
    text: "I remember that day when I proposed to you again, that was the start of our relationship on 11-06-2021. When I was in fever having my covid vaccination, that hangover was the best because it made me propose to you and we got together.",
    rotate: 2,
  },
  {
    id: 5,
    text: "And the last day is awaiting when we will be together forever and ever, and I am waiting for that day very eagerly.",
    rotate: -3,
    note: "P.S. We will take photos together for real one day In sha allah. That day will be very soon In sha allah.",
    image: "/us.jpeg"
  }
];

const Gallery = () => {
  return (
    <section id="memories" className="py-16 md:py-32 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-script text-vintage-ink mb-4 drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)]">Our Memories</h2>
          <p className="font-garamond text-vintage-ink/80 italic text-xl">
            A few moments that I will cherish forever.
          </p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ scale: 1.02, zIndex: 50 }}
              className="relative break-inside-avoid"
            >
              <motion.div
                style={{ rotate: `${memory.rotate}deg` }}
                className="relative group bg-[#fdfbf7] p-6 shadow-[0_10px_20px_rgba(0,0,0,0.15)] border border-black/10 transition-all duration-300"
              >
                {/* Retro Scotch Tape */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/40 backdrop-blur-sm border border-black/10 shadow-sm rotate-2 z-30 opacity-70" style={{ clipPath: 'polygon(5% 0, 95% 0, 100% 10%, 95% 90%, 100% 100%, 5% 100%, 0 90%, 5% 10%)' }}></div>

                {/* Floral Polaroid Frame / Image */}
                <div className="w-full h-60 overflow-hidden bg-[#e3d5ca] mb-6 relative border border-black/20 shadow-inner flex flex-col items-center justify-center group-hover:bg-[#d8c3b1] transition-colors duration-500">
                  <div className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none z-10" style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')" }}></div>

                  {memory.image ? (
                    <img src={memory.image} alt="Future us" className="w-full h-full object-contain opacity-100 sepia-[0.3] contrast-[1.1] group-hover:sepia-0 transition-all duration-500" />
                  ) : (
                    <Flower2 className="w-16 h-16 text-wax-red/60 mb-2 drop-shadow-sm group-hover:scale-110 transition-transform duration-500" />
                  )}

                  {!memory.image && <Heart className="w-6 h-6 text-vintage-gold/50 absolute bottom-4 right-4" />}
                </div>

                {/* Memory Text */}
                <div className="text-center px-2 pb-4">
                  <p className="text-vintage-ink font-garamond text-xl md:text-2xl leading-relaxed italic">
                    "{memory.text}"
                  </p>

                  {memory.note && (
                    <div className="mt-8 pt-4 border-t border-vintage-ink/10">
                      <p className="text-wax-red font-script text-2xl font-bold">
                        {memory.note}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
