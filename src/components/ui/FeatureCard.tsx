import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
  tag?: string;
  iconBgColor?: string;
  slug: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ 
  icon, 
  title, 
  description, 
  tag,
  iconBgColor = 'bg-brand-blue',
  slug
}) => {
  return (
    <Link to={`/features/${slug}`} className="block h-full perspective-1000">
      <motion.div 
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all group h-full cursor-pointer relative overflow-hidden flex flex-col"
      >
        {/* Decorative background blur */}
        <div className={`absolute -right-10 -top-10 w-40 h-40 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-3xl ${iconBgColor}`}></div>
        
        <div className="flex justify-between items-start mb-8 relative z-10">
          <div className={`w-16 h-16 rounded-2xl ${iconBgColor} flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
            {React.cloneElement(icon as React.ReactElement, { size: 28 })}
          </div>
          {tag && (
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-blue bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100 shadow-sm">
              {tag}
            </span>
          )}
        </div>
        
        <div className="relative z-10 flex-1 flex flex-col">
          <h3 className="font-heading font-extrabold text-2xl text-slate-900 mb-3 group-hover:text-brand-blue transition-colors">
            {title}
          </h3>
          <p className="text-base text-slate-600 leading-relaxed font-medium">
            {description}
          </p>
        </div>
      </motion.div>
    </Link>
  );
};

export default FeatureCard;
