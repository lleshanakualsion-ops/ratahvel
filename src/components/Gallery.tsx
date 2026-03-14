import React from 'react';
import { motion } from 'motion/react';

export const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?q=80&w=2071&auto=format&fit=crop", // Swiss mountains
    "https://images.unsplash.com/photo-1520114878144-6123749968dd?q=80&w=2070&auto=format&fit=crop", // Alpine village
    "https://images.unsplash.com/photo-1486915307544-b1ae7d33a214?q=80&w=2070&auto=format&fit=crop", // Skiing
    "https://images.unsplash.com/photo-1551882547-ff43c63e1c2a?q=80&w=2070&auto=format&fit=crop", // Luxury hotel
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop", // Spa
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop", // Dining
    "https://images.unsplash.com/photo-1482867996988-29ec3aee816d?q=80&w=2071&auto=format&fit=crop", // Winter forest
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop", // Summer mountains
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop", // Chalet interior
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <span className="uppercase tracking-[0.3em] text-xs font-semibold text-alpine-wood">Visual Journey</span>
          <h1 className="text-5xl md:text-7xl text-alpine-green">Gallery</h1>
          <p className="max-w-2xl mx-auto text-gray-500 font-light text-lg">
            A glimpse into the serene beauty and luxury of Rathvel Alpine Resort & Spa.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="break-inside-avoid rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
            >
              <img
                src={img}
                alt={`Gallery ${i}`}
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
