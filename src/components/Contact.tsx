import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'submitted'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('submitted');
      // Reset after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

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
          <span className="uppercase tracking-[0.3em] text-xs font-semibold text-alpine-wood">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl text-alpine-green">Contact & Booking</h1>
          <p className="max-w-2xl mx-auto text-gray-500 font-light text-lg">
            Our team is here to help you plan your perfect alpine getaway.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="space-y-12">
            <div className="space-y-8">
              <h3 className="text-2xl font-serif text-alpine-green">Resort Information</h3>
              <ul className="space-y-6">
                <li className="flex items-start space-x-4">
                  <div className="bg-alpine-snow p-3 rounded-xl text-alpine-wood shadow-sm">
                    <MapPin size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-widest font-bold text-gray-400">Address</p>
                    <p className="text-sm font-medium">Rathvel Village, Canton Fribourg, Switzerland</p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="bg-alpine-snow p-3 rounded-xl text-alpine-wood shadow-sm">
                    <Phone size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-widest font-bold text-gray-400">Phone</p>
                    <p className="text-sm font-medium">+41 26 555 9821</p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="bg-alpine-snow p-3 rounded-xl text-alpine-wood shadow-sm">
                    <Mail size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-widest font-bold text-gray-400">Email</p>
                    <p className="text-sm font-medium">info@rathvelalpine.ch</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="space-y-8">
              <h3 className="text-2xl font-serif text-alpine-green">Reception Hours</h3>
              <div className="flex items-center space-x-4">
                <div className="bg-alpine-snow p-3 rounded-xl text-alpine-wood shadow-sm">
                  <Clock size={20} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium">Available 24/7</p>
                  <p className="text-xs text-gray-400">Our team is always here for you.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white p-10 md:p-16 rounded-3xl shadow-xl border border-alpine-green/5 min-h-[600px] flex flex-col justify-center">
            {status === 'submitted' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
              >
                <div className="w-20 h-20 bg-alpine-green text-alpine-snow rounded-full flex items-center justify-center">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-3xl font-serif text-alpine-green">Inquiry Received</h3>
                <p className="text-gray-500 max-w-sm">
                  Thank you for your interest in Rathvel Alpine Resort. Our concierge will contact you within 24 hours to finalize your booking.
                </p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="text-alpine-wood uppercase text-xs tracking-widest font-bold border-b border-alpine-wood pb-1"
                >
                  Send another inquiry
                </button>
              </motion.div>
            ) : status === 'sending' ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                <div className="w-16 h-16 border-4 border-alpine-wood border-t-transparent rounded-full animate-spin" />
                <p className="text-alpine-green font-serif text-xl">Sending your inquiry...</p>
              </div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-alpine-green transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-alpine-green transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood">Arrival Date</label>
                    <input
                      type="date"
                      required
                      className="w-full bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-alpine-green transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood">Departure Date</label>
                    <input
                      type="date"
                      required
                      className="w-full bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-alpine-green transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood">Room Type</label>
                  <select required className="w-full bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-alpine-green transition-colors appearance-none">
                    <option value="">Select a room...</option>
                    <option>Standard Alpine Room</option>
                    <option>Deluxe Mountain View Room</option>
                    <option>Junior Suite</option>
                    <option>Luxury Spa Suite</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-alpine-wood">Special Requests</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about any special requirements..."
                    className="w-full bg-transparent border-b border-gray-200 py-3 focus:outline-none focus:border-alpine-green transition-colors resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full flex items-center justify-center space-x-3">
                  <span>SEND INQUIRY</span>
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
