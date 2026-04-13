import React from 'react';
import { motion } from 'framer-motion';

const StatsSection = () => {
  const stats = [
    { 
      label: 'Total Downloads', 
      value: '29.6M', 
      subText: '21% More Than Last Month' 
    },
    { 
      label: 'Total Reviews', 
      value: '906K', 
      subText: '46% More Than Last Month' 
    },
    { 
      label: 'Active Apps', 
      value: '132+', 
      subText: '31 More Will Launch' 
    }
  ];

  return (
    <div className="w-full bg-linear-to-r from-purple-700 to-violet-500 py-4 md:py-14 px-6 flex flex-col items-center text-white font-sans">
      
      {/* --- Main Headline --- */}
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-5xl font-bold mb-14 text-center tracking-tight"
      >
        Trusted By Millions, Built For You
      </motion.h2>

      {/* --- Stats Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full max-w-6xl">
        {stats.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-2"
          >
            {/* Label (e.g., Total Downloads) */}
            <p className="text-white/80 text-sm md:text-base font-medium uppercase tracking-wider">
              {item.label}
            </p>

            {/* Main Value (e.g., 29.6M) */}
            <h3 className="text-4xl md:text-6xl font-extrabold tracking-tighter">
              {item.value}
            </h3>

            {/* Sub-text (e.g., % Increase) */}
            <p className="text-white/70 text-xs md:text-sm font-light">
              {item.subText}
            </p>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default StatsSection;