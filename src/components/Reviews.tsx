import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const ReviewCard = ({ name, rating, text, date }: { name: string; rating: number; text: string; date: string; key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="bg-white p-10 rounded-3xl shadow-sm border border-alpine-green/5 space-y-6 relative overflow-hidden"
  >
    <Quote className="absolute -top-4 -right-4 text-alpine-green/5 w-32 h-32" />
    <div className="flex justify-between items-start relative z-10">
      <div className="space-y-1">
        <h4 className="text-xl font-serif text-alpine-green">{name}</h4>
        <p className="text-xs text-gray-400 uppercase tracking-widest">{date}</p>
      </div>
      <div className="flex space-x-1 text-alpine-wood">
        {[...Array(rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
      </div>
    </div>
    <p className="text-gray-600 font-light leading-relaxed italic relative z-10">"{text}"</p>
  </motion.div>
);

export const Reviews = () => {
  const reviews = [
    { name: "Elena M.", rating: 5, text: "Beautiful quiet Swiss mountain retreat. The attention to detail in the rooms and the warmth of the staff made us feel right at home.", date: "February 2024" },
    { name: "Thomas K.", rating: 5, text: "Amazing spa and incredible mountain views. The heated outdoor pool is a must-experience, especially when it's snowing!", date: "January 2024" },
    { name: "Sarah L.", rating: 4, text: "Authentic Swiss experience away from crowded resorts. The food at Alpine Taste was exceptional, especially the cheese fondue.", date: "December 2023" },
    { name: "Marc B.", rating: 5, text: "Perfect place to relax after skiing. The Snow Peak Lounge has the best atmosphere and signature cocktails in the area.", date: "March 2024" },
  ];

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
          <span className="uppercase tracking-[0.3em] text-xs font-semibold text-alpine-wood">Testimonials</span>
          <h1 className="text-5xl md:text-7xl text-alpine-green">Guest Reviews</h1>
          <div className="flex items-center justify-center space-x-4 pt-4">
            <div className="text-4xl font-serif text-alpine-green">4.6</div>
            <div className="text-left">
              <div className="flex space-x-1 text-alpine-wood">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} className={i < 4 ? "" : "stroke-current"} />)}
              </div>
              <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Average Rating</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, i) => (
            <ReviewCard 
              key={i} 
              name={review.name} 
              rating={review.rating} 
              text={review.text} 
              date={review.date} 
            />
          ))}
        </div>

        <div className="mt-24 text-center space-y-8">
          <h3 className="text-2xl font-serif text-alpine-green">Share Your Experience</h3>
          <p className="text-gray-400 font-light max-w-xl mx-auto">We value your feedback. Tell us about your stay at Rathvel Alpine Resort & Spa.</p>
          <button className="btn-outline">WRITE A REVIEW</button>
        </div>
      </div>
    </motion.div>
  );
};
