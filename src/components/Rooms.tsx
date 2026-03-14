import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Wifi, Tv, Wind, Thermometer, Utensils, Mountain } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RoomCard = ({ title, img, price, description }: { title: string; img: string; price: string; description: string; key?: React.Key }) => {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-alpine-green/5"
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-alpine-snow/90 backdrop-blur px-4 py-2 rounded-full text-xs font-bold tracking-widest text-alpine-green">
          FROM {price} / NIGHT
        </div>
      </div>
      <div className="p-8 space-y-6">
        <div className="space-y-2">
          <h3 className="text-3xl font-serif text-alpine-green">{title}</h3>
          <p className="text-gray-500 font-light leading-relaxed">{description}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2 text-xs text-gray-400 uppercase tracking-widest">
            <Mountain size={14} /> <span>Mountain View</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-400 uppercase tracking-widest">
            <Wifi size={14} /> <span>Free WiFi</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-400 uppercase tracking-widest">
            <Coffee size={14} /> <span>Coffee Machine</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-400 uppercase tracking-widest">
            <Thermometer size={14} /> <span>Heated Floors</span>
          </div>
        </div>

        <button 
          onClick={() => navigate('/contact')}
          className="w-full btn-outline py-3 text-xs tracking-[0.2em]"
        >
          BOOK THIS ROOM
        </button>
      </div>
    </motion.div>
  );
};

export const Rooms = () => {
  const rooms = [
    {
      title: "Standard Alpine Room",
      img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
      price: "CHF 280",
      description: "A cozy retreat featuring traditional wood accents and essential luxury for the modern traveler."
    },
    {
      title: "Deluxe Mountain View Room",
      img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2050&auto=format&fit=crop",
      price: "CHF 350",
      description: "Wake up to breathtaking panoramas of the Swiss Prealps from your private balcony."
    },
    {
      title: "Junior Suite",
      img: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop",
      price: "CHF 480",
      description: "Spacious living area combined with elegant design, perfect for couples seeking extra comfort."
    },
    {
      title: "Luxury Spa Suite",
      img: "https://images.unsplash.com/photo-1591088398332-8a77d399a8a5?q=80&w=1974&auto=format&fit=crop",
      price: "CHF 650",
      description: "The pinnacle of alpine luxury, featuring an in-room sauna and direct access to wellness facilities."
    }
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
          <span className="uppercase tracking-[0.3em] text-xs font-semibold text-alpine-wood">Accommodation</span>
          <h1 className="text-5xl md:text-7xl text-alpine-green">Rooms & Suites</h1>
          <p className="max-w-2xl mx-auto text-gray-500 font-light text-lg">
            Each of our rooms is a sanctuary of peace, blending traditional Swiss craftsmanship with contemporary luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {rooms.map((room, i) => (
            <RoomCard 
              key={i} 
              title={room.title} 
              img={room.img} 
              price={room.price} 
              description={room.description} 
            />
          ))}
        </div>

        <div className="mt-24 bg-alpine-green rounded-3xl p-12 text-alpine-snow flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h2 className="text-3xl">Included in Every Stay</h2>
            <p className="text-alpine-mist/60 font-light">Experience the Rathvel standard of hospitality.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-2">
              <Wifi size={24} className="text-alpine-wood" />
              <span className="text-[10px] uppercase tracking-widest">High Speed WiFi</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Tv size={24} className="text-alpine-wood" />
              <span className="text-[10px] uppercase tracking-widest">Smart TV</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <Utensils size={24} className="text-alpine-wood" />
              <span className="text-[10px] uppercase tracking-widest">Room Service</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
