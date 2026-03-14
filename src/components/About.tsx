import React from 'react';
import { motion } from 'motion/react';
import { History, Heart, Users, Shield } from 'lucide-react';

export const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <span className="uppercase tracking-[0.3em] text-xs font-semibold text-alpine-wood">Our Story</span>
          <h1 className="text-5xl md:text-7xl text-alpine-green">Tradition & Luxury</h1>
          <p className="max-w-2xl mx-auto text-gray-500 font-light text-lg">
            A family legacy of Swiss hospitality in the heart of the Prealps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-8">
            <h2 className="text-4xl text-alpine-green">A Century of Hospitality</h2>
            <p className="text-lg text-gray-600 leading-relaxed font-light">
              Founded in 1920, Rathvel Alpine Resort & Spa began as a small family mountain hut. Over four generations, we have transformed it into a world-class luxury retreat while preserving the authentic Swiss spirit that our guests have loved for decades.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed font-light">
              Our philosophy is simple: to provide a sanctuary where modern luxury and traditional alpine charm coexist in perfect harmony. We believe in the restorative power of nature and the importance of genuine human connection.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"
              alt="Mountain History"
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 bg-alpine-wood p-8 rounded-2xl text-alpine-snow hidden md:block">
              <p className="text-4xl font-serif">1920</p>
              <p className="text-xs uppercase tracking-widest font-bold opacity-70">Established</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: <History size={32} />, title: 'Heritage', desc: 'Preserving Swiss traditions for over 100 years.' },
            { icon: <Heart size={32} />, title: 'Passion', desc: 'Dedicated to providing an unforgettable experience.' },
            { icon: <Users size={32} />, title: 'Family-Run', desc: 'Personalized service from our family to yours.' },
            { icon: <Shield size={32} />, title: 'Quality', desc: 'The highest standards of Swiss luxury and safety.' },
          ].map((item, i) => (
            <div key={i} className="space-y-4 text-center">
              <div className="flex justify-center text-alpine-wood">{item.icon}</div>
              <h4 className="text-xl font-serif text-alpine-green">{item.title}</h4>
              <p className="text-sm text-gray-400 font-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
