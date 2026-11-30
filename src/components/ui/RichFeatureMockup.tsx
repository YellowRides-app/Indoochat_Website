import React from 'react';
import { motion } from 'framer-motion';
import { VisualType } from '../../data/featuresData';
import FeatureMockup from './FeatureMockup';

interface RichFeatureMockupProps {
  slug: string;
  visualType: VisualType;
  sectionId: string;
}

const RichFeatureMockup: React.FC<RichFeatureMockupProps> = ({ slug, visualType, sectionId }) => {
  
  if (visualType === 'single-phone') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <FeatureMockup slug={slug} />
      </motion.div>
    );
  }

  if (visualType === 'double-phone') {
    return (
      <div className="relative w-full max-w-[500px] h-[550px] lg:h-[600px] flex items-center justify-center">
        {/* Back Phone */}
        <motion.div 
          initial={{ opacity: 0, x: -50, rotate: -15, scale: 0.9 }}
          whileInView={{ opacity: 1, x: -60, rotate: -8, scale: 0.9 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute z-0"
        >
          <FeatureMockup slug="voice-video-calls" />
        </motion.div>

        {/* Front Phone */}
        <motion.div 
          initial={{ opacity: 0, x: 50, rotate: 15 }}
          whileInView={{ opacity: 1, x: 40, rotate: 5 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="absolute z-10"
        >
          <FeatureMockup slug={slug} />
        </motion.div>
      </div>
    );
  }

  if (visualType === 'laptop-phone') {
    return (
      <div className="relative w-full max-w-[600px] h-[450px] flex items-center justify-center mt-12 lg:mt-0">
        {/* Laptop */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-0 w-[500px] h-[300px] bg-slate-800 rounded-t-2xl rounded-b-md border-[12px] border-slate-900 shadow-2xl flex flex-col"
        >
          <div className="flex-1 bg-white overflow-hidden relative flex">
             {/* Simple Desktop App Mockup */}
             <div className="w-1/3 bg-slate-50 border-r border-slate-200 p-3 flex flex-col gap-2">
                <div className="w-full h-8 bg-slate-200 rounded-md mb-2"></div>
                <div className="w-full h-12 bg-white rounded-md shadow-sm border border-slate-100 flex items-center px-2 gap-2"><div className="w-8 h-8 rounded-full bg-blue-100"></div><div className="w-16 h-3 bg-slate-200 rounded-full"></div></div>
                <div className="w-full h-12 bg-transparent rounded-md flex items-center px-2 gap-2"><div className="w-8 h-8 rounded-full bg-green-100"></div><div className="w-20 h-3 bg-slate-200 rounded-full"></div></div>
                <div className="w-full h-12 bg-transparent rounded-md flex items-center px-2 gap-2"><div className="w-8 h-8 rounded-full bg-orange-100"></div><div className="w-14 h-3 bg-slate-200 rounded-full"></div></div>
             </div>
             <div className="flex-1 bg-[#efeae2] relative flex flex-col p-4 justify-end gap-3">
               <div className="w-1/2 h-10 bg-white rounded-lg rounded-tl-none self-start shadow-sm"></div>
               <div className="w-2/3 h-16 bg-[#d9fdd3] rounded-lg rounded-tr-none self-end shadow-sm"></div>
               <div className="w-1/3 h-8 bg-white rounded-lg rounded-tl-none self-start shadow-sm"></div>
               <div className="absolute bottom-2 inset-x-2 h-10 bg-white rounded-full"></div>
             </div>
          </div>
          {/* Laptop Base */}
          <div className="absolute -bottom-4 -left-8 -right-8 h-4 bg-slate-300 rounded-b-xl shadow-xl border-t border-slate-400">
             <div className="w-24 h-1 bg-slate-400 mx-auto rounded-b-md"></div>
          </div>
        </motion.div>

        {/* Phone Overlapping */}
        <motion.div 
          initial={{ opacity: 0, x: 50, y: 50 }}
          whileInView={{ opacity: 1, x: 120, y: 30 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="absolute z-10 scale-[0.6] origin-bottom-right"
        >
          <FeatureMockup slug={slug} />
        </motion.div>
      </div>
    );
  }

  return null;
};

export default RichFeatureMockup;
