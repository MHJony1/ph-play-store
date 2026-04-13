import React from 'react';
import { motion } from 'framer-motion';
import mockupImg from '../../assets/hero.png';

const Banner = () => {
  return (
    // h-screen ar overflow-hidden thakbe jate scrollbar na ashe
    <div>
      
      {/* --- Top Text Content --- */}
      {/* pt-12 (desktop) ar pt-8 (mobile) spacing tightly control kora hoyeche */}
      <div className="w-full pt-8 md:pt-8 px-4 text-center z-10 shrink-0">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#232F3E] leading-15 mb-3">
            We Build <br />
            <span className="text-[#8B5CF6]">Productive</span> Apps
          </h1>
          
          <p className="text-gray-500 text-sm md:text-lg max-w-2xl mx-auto mb-6 leading-relaxed font-medium">
            At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. 
            Our goal is to turn your ideas into digital experiences.
          </p>
        </motion.div>

        {/* --- Colourful Buttons (Using Custom SVGs for Hubhu Same Look) --- */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          {/* Google Play Button */}
          <button className="flex items-center gap-3 px-6 py-2.5 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all font-bold text-gray-800 text-sm md:text-base">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3.60938 1.44062L13.1203 10.9516L16.4812 7.59062L3.60938 1.44062Z" fill="#EA4335"/>
              <path d="M3.60938 22.5594L16.4812 16.4094L13.1203 13.0484L3.60938 22.5594Z" fill="#FBBC04"/>
              <path d="M13.1203 10.9516L3.60938 1.44062V22.5594L13.1203 13.0484L13.1203 10.9516Z" fill="#4285F4"/>
              <path d="M20.3906 9.45937L16.4812 7.59062L13.1203 10.9516L13.1203 13.0484L16.4812 16.4094L20.3906 14.5406C21.4031 14.0531 22.0125 13.0687 22.0125 12C22.0125 10.9312 21.4031 9.94687 20.3906 9.45937Z" fill="#34A853"/>
            </svg>
            Google Play
          </button>

          {/* App Store Button */}
          <button className="flex items-center gap-3 px-6 py-2.5 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all font-bold text-gray-800 text-sm md:text-base">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect width="24" height="24" rx="5" fill="#007AFF"/>
              <path d="M12 5C10.06 5 8.24 5.78 6.88 7.12C5.54 8.48 4.75 10.3 4.75 12.25C4.75 14.19 5.53 16 6.88 17.37C8.24 18.72 10.06 19.5 12 19.5C13.94 19.5 15.76 18.72 17.12 17.37C18.46 16.01 19.25 14.19 19.25 12.25C19.25 10.31 18.47 8.48 17.12 7.12C15.76 5.78 13.94 5 12 5ZM14.15 15.15L12 13.85L9.85 15.15L10.4 12.7L8.5 11.05L10.95 10.85L12 8.6L13.05 10.85L15.5 11.05L13.6 12.7L14.15 15.15Z" fill="white"/>
            </svg>
            App Store
          </button>
        </motion.div>
      </div>

      {/* --- Visual Content Wrapper --- */}
      {/* flex-1 deya hoyeche jate baki space-ta shey nije niye image ke center rakhe */}
      <div className="relative w-full flex-1 flex justify-center items-end max-w-300 mx-auto overflow-hidden">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 w-[300px] md:w-[480px] lg:w-[675px] h-full"
        >
          <img 
            src={mockupImg} 
            alt="App Mockup" 
            className="w-full pb-1 h-auto drop-shadow-[0_15px_40px_rgba(0,0,0,0.1)] object-contain -mb-2.5"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Banner;