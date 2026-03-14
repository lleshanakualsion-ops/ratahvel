import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Wine, Clock, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MenuItem = ({ name, price, description }: { name: string; price?: string; description?: string }) => (
  <div className="group py-4 border-b border-gray-100 flex justify-between items-start">
    <div className="space-y-1">
      <h4 className="text-lg font-medium text-alpine-green group-hover:text-alpine-wood transition-colors">{name}</h4>
      {description && <p className="text-sm text-gray-400 font-light">{description}</p>}
    </div>
    {price && <span className="text-alpine-wood font-serif text-lg">{price}</span>}
  </div>
);

export const Dining = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24"
    >
      {/* Restaurant Hero */}
      <section className="px-6 max-w-7xl mx-auto mb-24">
        <div className="relative h-[60vh] rounded-3xl overflow-hidden mb-16">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
            alt="Alpine Taste Restaurant"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute bottom-12 left-12 text-alpine-snow space-y-2">
            <span className="uppercase tracking-[0.3em] text-xs font-semibold opacity-80">Fine Dining</span>
            <h1 className="text-5xl md:text-7xl">Alpine Taste</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-4xl text-alpine-green">A Journey of Flavors</h2>
            <p className="text-lg text-gray-600 leading-relaxed font-light">
              At Alpine Taste, we celebrate the rich culinary heritage of Switzerland. Our chef sources ingredients from local mountain farms to create dishes that are both authentic and innovative. From traditional cheese fondue to modern healthy wellness meals, every bite is a tribute to the Alps.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
              <div className="space-y-6">
                <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-alpine-wood">Breakfast</h3>
                <MenuItem name="Swiss Cheese Platter" description="Selection of local Gruyère and Vacherin." />
                <MenuItem name="Fresh Croissants" description="Baked daily in our alpine kitchen." />
                <MenuItem name="Yogurt & Granola" description="With mountain berries and local honey." />
              </div>
              <div className="space-y-6">
                <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-alpine-wood">Dinner Favorites</h3>
                <MenuItem name="Cheese Fondue" description="Traditional blend served with rustic bread." />
                <MenuItem name="Alpine Trout" description="Freshly caught, served with mountain herbs." />
                <MenuItem name="Mushroom Risotto" description="With wild forest mushrooms and truffle oil." />
              </div>
            </div>
          </div>

          <div className="bg-alpine-snow border border-alpine-green/5 p-10 rounded-2xl shadow-sm space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-serif text-alpine-green">Opening Hours</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-gray-400">Breakfast</span>
                  <span className="font-medium">7:00 – 10:30</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-gray-400">Lunch</span>
                  <span className="font-medium">12:00 – 3:00</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-gray-400">Dinner</span>
                  <span className="font-medium">6:00 – 10:00</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => navigate('/contact')}
              className="w-full btn-primary"
            >
              RESERVE A TABLE
            </button>
          </div>
        </div>
      </section>

      {/* Lounge Section */}
      <section className="bg-alpine-green py-24 px-6 text-alpine-snow">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <span className="uppercase tracking-[0.3em] text-xs font-semibold text-alpine-wood">Lounge & Bar</span>
            <h2 className="text-4xl md:text-6xl">Snow Peak Lounge</h2>
            <p className="text-alpine-mist/70 font-light leading-relaxed">
              The perfect place to unwind after a day on the slopes. Enjoy our signature cocktails, fine Swiss wines, or a warming hot chocolate by the fireplace.
            </p>
            
            <div className="space-y-6 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="text-alpine-wood uppercase text-[10px] tracking-widest font-bold">Signature Cocktails</h4>
                  <ul className="text-sm space-y-2 opacity-80">
                    <li>Alpine Spritz</li>
                    <li>Mountain Mule</li>
                    <li>Swiss Berry Martini</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-alpine-wood uppercase text-[10px] tracking-widest font-bold">Swiss Selection</h4>
                  <ul className="text-sm space-y-2 opacity-80">
                    <li>Local Craft Beers</li>
                    <li>Valais White Wine</li>
                    <li>Vaud Red Wine</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 text-alpine-mist/50">
              <Clock size={18} />
              <span className="text-sm tracking-widest uppercase">Open Daily: 5:00 PM – 12:00 AM</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1516997121675-4c2d04fe1321?q=80&w=2070&auto=format&fit=crop"
              alt="Cocktail"
              className="rounded-2xl aspect-square object-cover"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?q=80&w=1974&auto=format&fit=crop"
              alt="Bar Interior"
              className="rounded-2xl aspect-square object-cover mt-8"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </motion.div>
  );
};
