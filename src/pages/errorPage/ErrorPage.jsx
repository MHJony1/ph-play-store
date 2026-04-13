import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import errorImage from '../../assets/error-404.png';

const ErrorPage = () => {
  const navigate = useNavigate();

  // Ager page-e back korar function
  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="h-screen w-full bg-[#0f172a] flex flex-col items-center justify-center px-6 text-white overflow-hidden relative font-sans">
      
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-125 h-125 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Content */}
      <div className="max-w-3xl w-full text-center z-10 flex flex-col items-center">
        
        {/* Animated Image Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="mb-8 w-full max-w-[320px] md:max-w-110"
        >
          <img 
            src={errorImage}
            alt="404 Unplugged" 
            className="w-full h-auto drop-shadow-[0_0_40px_rgba(168,85,247,0.25)] select-none"
          />
        </motion.div>

        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="space-y-4"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-none uppercase">
            Lost in <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-violet-400 to-blue-400">
              Cyberspace?
            </span>
          </h1>
          
          <p className="text-gray-400 text-base md:text-lg max-w-md mx-auto leading-relaxed">
            The link is broken or the page has been moved. Don't worry, even the best explorers get lost sometimes.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-7 mb-3 flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
        >
          {/* Home Button  */}
          <Link
            to="/"
            className="w-full sm:w-auto px-10 py-3.5 bg-linear-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold rounded-xl transition-all duration-300 shadow-[0_10px_20px_-5px_rgba(124,58,237,0.4)] active:scale-95 text-center"
          >
            Take Me Home
          </Link>
          
          {/* Go Back Button (Functional) */}
          <button
            onClick={handleGoBack}
            className="w-full sm:w-auto px-10 py-3.5 bg-slate-800/50 border border-slate-700 hover:bg-slate-800 hover:border-slate-500 text-gray-300 hover:text-white font-bold rounded-xl transition-all duration-300 active:scale-95 text-center backdrop-blur-sm"
          >
            Return to Safety
          </button>
        </motion.div>
      </div>

      {/* Modern Minimal Footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 flex flex-col items-center gap-2"
      >
        <div className="h-px w-12 bg-slate-700 mb-2"></div>
        <p className="text-[10px] md:text-xs text-slate-500 tracking-[0.4em] uppercase font-medium">
          Error Code: 404 | Connection Terminated
        </p>
      </motion.div>

    </div>
  );
};

export default ErrorPage;