import React from 'react';
import { motion } from 'motion/react';
import { Clock, Thermometer, Droplets, Sparkles, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ServiceItem = ({ name, description }: { name: string; description?: string }) => (
  <div className="py-6 border-b border-gray-100 flex justify-between items-center group">
    <div className="space-y-1">
      <h4 className="text-xl font-serif text-alpine-green group-hover:text-alpine-wood transition-colors">{name}</h4>
      {description && <p className="text-sm text-gray-400 font-light">{description}</p>}
    </div>
    <div className="w-2 h-2 rounded-full bg-alpine-wood opacity-0 group-hover:opacity-100 transition-opacity" />
  </div>
);

export const Spa = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24"
    >
      {/* Hero */}
      <section className="px-6 max-w-7xl mx-auto mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <span className="uppercase tracking-[0.3em] text-xs font-semibold text-alpine-wood">Wellness Sanctuary</span>
            <h1 className="text-5xl md:text-7xl text-alpine-green leading-tight">Alpine Rejuvenation</h1>
            <p className="text-lg text-gray-600 leading-relaxed font-light">
              Our spa is a tribute to the healing power of the mountains. Using locally sourced herbs and traditional techniques, we offer a sanctuary for the body and soul.
            </p>
            <div className="flex items-center space-x-8 pt-4">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood mb-1">Spa Hours</span>
                <span className="text-sm font-medium">10:00 AM – 9:00 PM</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood mb-1">Pool Hours</span>
                <span className="text-sm font-medium">8:00 AM – 8:00 PM</span>
              </div>
            </div>
          </div>
          <div className="aspect-square rounded-full overflow-hidden border-[16px] border-alpine-snow shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop"
              alt="Spa Treatment"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Pool Section */}
      <section className="bg-alpine-green py-24 px-6 text-alpine-snow overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            <img
              src="https://images.unsplash.com/photo-1572331165267-854da2b10ccc?q=80&w=2070&auto=format&fit=crop"
              alt="Heated Outdoor Pool"
              className="rounded-2xl shadow-2xl w-full"
              referrerPolicy="no-referrer"
            />
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="absolute -bottom-10 -right-10 bg-alpine-wood p-8 rounded-2xl space-y-2 hidden md:block"
            >
              <Thermometer size={32} />
              <p className="text-2xl font-serif">30°C</p>
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-70">Heated Outdoor Pool</p>
            </motion.div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-4xl md:text-5xl">Swimming Above the Clouds</h2>
            <p className="text-alpine-mist/70 font-light leading-relaxed">
              Our heated outdoor pool offers a unique experience. Swim in 30°C water while surrounded by snow-capped peaks or lush summer forests.
            </p>
            <ul className="space-y-4">
              {[
                { icon: <Droplets size={20} />, text: 'Pool bar with healthy refreshments' },
                { icon: <Sparkles size={20} />, text: 'Sun loungers with mountain views' },
                { icon: <Heart size={20} />, text: 'Private mountain view deck' },
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-4 text-alpine-mist/90">
                  <span className="text-alpine-wood">{item.icon}</span>
                  <span className="text-sm tracking-wide">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Treatments Menu */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-alpine-green mb-4">Treatment Menu</h2>
          <p className="text-gray-400 font-light">Curated wellness experiences for your well-being.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12">
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-alpine-wood mb-8">Massages</h3>
            <ServiceItem name="Swedish Massage" description="Classic relaxation for muscle tension." />
            <ServiceItem name="Deep Tissue Massage" description="Intense pressure for chronic muscle issues." />
            <ServiceItem name="Hot Stone Massage" description="Warmed volcanic stones for deep heat therapy." />
            <ServiceItem name="Alpine Herbal Massage" description="Signature treatment with local Swiss herbs." />
            <ServiceItem name="Couples Massage" description="Shared relaxation in our private suite." />
          </div>
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-alpine-wood mb-8">Wellness & Beauty</h3>
            <ServiceItem name="Aromatherapy" description="Essential oils for emotional and physical health." />
            <ServiceItem name="Facial Treatments" description="Rejuvenating care for all skin types." />
            <ServiceItem name="Body Scrubs" description="Exfoliation with mountain salts and oils." />
            <ServiceItem name="Detox Therapy" description="Purifying treatments for body renewal." />
            <ServiceItem name="Sauna & Steam Room" description="Complimentary access for all guests." />
          </div>
        </div>

        <div className="mt-20 text-center">
          <button 
            onClick={() => navigate('/contact')}
            className="btn-primary"
          >
            BOOK A TREATMENT
          </button>
        </div>
      </section>
    </motion.div>
  );
};
