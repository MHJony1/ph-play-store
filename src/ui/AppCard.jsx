import React from 'react';
import { motion } from 'framer-motion';
import { Download, Star } from 'lucide-react'; 
import { NavLink } from 'react-router'; 

const MotionNavLink = motion(NavLink);

const AppCard = ({ app , index }) => {
  return (
     <MotionNavLink
            to={`/apps/${app.id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative bg-white rounded-2xl p-4 shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer flex flex-col"
          >
            {/* Image Container */}
            <div className="overflow-hidden rounded-xl bg-gray-100 aspect-square mb-4">
              <img 
                src={app.image} 
                alt={app.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Title */}
            <h3 className="text-gray-800 font-bold text-lg leading-snug mb-4 line-clamp-2">
              {app.title}
            </h3>

            {/* Footer */}
            <div className="flex items-center justify-between mt-auto pt-2">
              <div className="flex items-center gap-1 bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold">
                <Download size={14} />
                <span>{app.downloads}</span>
              </div>

              <div className="flex items-center gap-1 bg-orange-50 text-orange-500 px-3 py-1 rounded-full text-xs font-bold">
                <span>{app.ratingAvg}</span>
                <Star size={14} fill="currentColor" />
              </div>
            </div>
          </MotionNavLink>
  );
};

export default AppCard;