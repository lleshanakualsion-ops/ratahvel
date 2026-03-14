import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Wind, Coffee, Wifi, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const SectionHeader = ({ title, subtitle, light = false }: { title: string; subtitle: string; light?: boolean }) => (
  <div className="text-center mb-16 space-y-4">
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`uppercase tracking-[0.3em] text-xs font-semibold ${light ? 'text-alpine-mist/60' : 'text-alpine-wood'}`}
    >
      {subtitle}
    </motion.span>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className={`text-4xl md:text-5xl lg:text-6xl ${light ? 'text-alpine-snow' : 'text-alpine-green'}`}
    >
      {title}
    </motion.h2>
  </div>
);

export const Home = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="overflow-hidden"
    >
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1502784444187-359ac186c5bb?q=80&w=2070&auto=format&fit=crop"
            alt="Swiss Prealps Landscape"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="relative z-10 text-center text-alpine-snow space-y-8 px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="uppercase tracking-[0.5em] text-sm font-light"
          >
            Welcome to the Swiss Prealps
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-9xl font-serif"
          >
            Rathvel
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="max-w-2xl mx-auto text-lg md:text-xl font-light tracking-wide opacity-90"
          >
            A family-run luxury retreat where traditional Swiss charm meets modern alpine wellness.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <Link to="/rooms" className="btn-primary bg-alpine-snow text-alpine-green hover:bg-alpine-mist">
              EXPLORE SUITES
            </Link>
            <Link to="/spa" className="btn-outline border-alpine-snow text-alpine-snow hover:bg-alpine-snow hover:text-alpine-green">
              WELLNESS RETREAT
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-alpine-snow/50 animate-bounce">
          <div className="w-px h-12 bg-alpine-snow/30 mx-auto" />
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <SectionHeader title="Authentic Alpine Luxury" subtitle="The Experience" />
          <p className="text-lg text-gray-600 leading-relaxed">
            Nestled at 1,020 meters in the heart of Canton Fribourg, Rathvel Alpine Resort & Spa is more than just a destination. It's a sanctuary where the silence of the mountains speaks louder than the noise of the world.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our family-run resort combines the warmth of traditional Swiss chalet architecture with the sophistication of modern luxury facilities, creating an atmosphere of timeless elegance.
          </p>
          <div className="pt-4">
            <Link to="/about" className="flex items-center space-x-2 text-alpine-wood font-semibold group">
              <span>DISCOVER OUR STORY</span>
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop"
              alt="Swiss Chalet Exterior"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-alpine-green rounded-2xl p-8 text-alpine-snow flex flex-col justify-end hidden md:flex">
            <span className="text-4xl font-serif mb-2">1,020m</span>
            <span className="text-xs uppercase tracking-widest opacity-60 font-semibold">Altitude in the Swiss Prealps</span>
          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="bg-alpine-green py-24 px-6 text-alpine-snow">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Curated Moments" subtitle="Our Facilities" light />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Alpine Wellness', desc: 'Heated outdoor pool and signature herbal treatments.', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop' },
              { title: 'Mountain Dining', desc: 'Authentic Swiss flavors at Alpine Taste Restaurant.', img: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2074&auto=format&fit=crop' },
              { title: 'Winter Adventures', desc: 'Direct access to pristine slopes and snowshoe trails.', img: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=2070&auto=format&fit=crop' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-video overflow-hidden rounded-xl mb-6">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-2xl mb-2">{item.title}</h3>
                <p className="text-alpine-mist/60 font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Testimonial Preview */}
      <section className="py-24 px-6 bg-alpine-snow">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="flex justify-center space-x-1 text-alpine-wood">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
          </div>
          <blockquote className="text-3xl md:text-4xl font-serif italic text-alpine-green leading-snug">
            "Authentic Swiss experience away from crowded resorts. The amazing spa and incredible mountain views made our stay unforgettable."
          </blockquote>
          <cite className="block text-sm uppercase tracking-[0.3em] font-bold text-alpine-wood not-italic">
            — Guest from Zurich
          </cite>
        </div>
      </section>

      {/* Quick Booking Bar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-4xl bg-alpine-snow shadow-2xl rounded-full p-2 flex items-center border border-alpine-green/5">
        <div className="flex-grow flex items-center px-6 space-x-8 overflow-x-auto no-scrollbar">
          <div className="flex flex-col min-w-max cursor-pointer hover:text-alpine-wood transition-colors" onClick={() => navigate('/contact')}>
            <span className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood">Check In</span>
            <span className="text-sm font-medium">Select Date</span>
          </div>
          <div className="flex flex-col min-w-max cursor-pointer hover:text-alpine-wood transition-colors" onClick={() => navigate('/contact')}>
            <span className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood">Guests</span>
            <span className="text-sm font-medium">2 Adults</span>
          </div>
          <div className="flex flex-col min-w-max cursor-pointer hover:text-alpine-wood transition-colors" onClick={() => navigate('/contact')}>
            <span className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood">Room Type</span>
            <span className="text-sm font-medium">Any Suite</span>
          </div>
        </div>
        <Link to="/contact" className="btn-primary rounded-full px-10 whitespace-nowrap">
          BOOK NOW
        </Link>
      </div>
    </motion.div>
  );
};
