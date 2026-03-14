import React from 'react';
import { motion } from 'motion/react';
import { Snowflake, Sun, Mountain, Bike, Camera, Map } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ActivityCard = ({ title, icon, items, img }: { title: string; icon: React.ReactNode; items: string[]; img: string }) => {
  const navigate = useNavigate();
  return (
    <div className="group relative h-[500px] rounded-3xl overflow-hidden shadow-xl">
      <img
        src={img}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-10 space-y-6">
        <div className="flex items-center space-x-4 text-alpine-wood">
          {icon}
          <h3 className="text-3xl text-alpine-snow">{title}</h3>
        </div>
        <ul className="grid grid-cols-2 gap-4">
          {items.map((item, i) => (
            <li key={i} className="flex items-center space-x-2 text-alpine-mist/80 text-sm">
              <div className="w-1 h-1 rounded-full bg-alpine-wood" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <button 
          onClick={() => navigate('/contact')}
          className="btn-primary bg-alpine-snow text-alpine-green w-full py-3 text-xs tracking-widest rounded-xl"
        >
          INQUIRE NOW
        </button>
      </div>
    </div>
  );
};

export const Activities = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <span className="uppercase tracking-[0.3em] text-xs font-semibold text-alpine-wood">Adventure</span>
          <h1 className="text-5xl md:text-7xl text-alpine-green">Alpine Activities</h1>
          <p className="max-w-2xl mx-auto text-gray-500 font-light text-lg">
            From the thrill of the slopes to the serenity of nature trails, Rathvel offers year-round experiences for every adventurer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ActivityCard
            title="Winter Season"
            icon={<Snowflake size={32} />}
            items={['Skiing', 'Snowboarding', 'Snowshoe Hiking', 'Sledding']}
            img="https://images.unsplash.com/photo-1486915307544-b1ae7d33a214?q=80&w=2070&auto=format&fit=crop"
          />
          <ActivityCard
            title="Summer Season"
            icon={<Sun size={32} />}
            items={['Hiking', 'Mountain Biking', 'Nature Tours', 'Photography Tours']}
            img="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop"
          />
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Mountain size={32} />, title: '1,020m Altitude', desc: 'Perfectly situated for optimal alpine conditions.' },
            { icon: <Map size={32} />, title: 'Local Guides', desc: 'Discover hidden gems with our experienced mountain experts.' },
            { icon: <Camera size={32} />, title: 'Scenic Views', desc: 'Unparalleled photography spots across the Swiss Prealps.' },
          ].map((feature, i) => (
            <div key={i} className="text-center space-y-4 p-8 rounded-2xl bg-alpine-snow border border-alpine-green/5">
              <div className="flex justify-center text-alpine-wood">{feature.icon}</div>
              <h4 className="text-xl font-serif text-alpine-green">{feature.title}</h4>
              <p className="text-sm text-gray-400 font-light leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
