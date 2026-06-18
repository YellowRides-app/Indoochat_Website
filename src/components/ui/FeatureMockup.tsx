import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Video, Send, MapPin, BarChart2, Users, Image as ImageIcon, Music } from 'lucide-react';

interface FeatureMockupProps {
  slug: string;
}

const FeatureMockup: React.FC<FeatureMockupProps> = ({ slug }) => {
  const renderMockupContent = () => {
    switch (slug) {
      case 'instant-translation':
        return (
          <div className="flex flex-col gap-4 p-4 h-full justify-end pb-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl rounded-bl-none p-3 shadow-sm w-[80%]"
            >
              <div className="flex items-center gap-1 mb-1"><span className="text-sm">🇪🇸</span> <span className="text-xs font-bold">¡Hola! ¿Cómo estás?</span></div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-2 pt-2 border-t border-gray-100 flex items-center gap-1">
                <span className="text-sm">🇬🇧</span> <span className="text-xs text-brand-blue font-medium">Hello! How are you?</span>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5 }}
              className="bg-brand-blue text-white rounded-2xl rounded-br-none p-3 shadow-sm w-[80%] self-end"
            >
              <div className="text-xs font-bold mb-1">I'm doing great, thanks!</div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="mt-2 pt-2 border-t border-white/20 flex items-center gap-1">
                <span className="text-sm">🇪🇸</span> <span className="text-xs text-blue-100 font-medium">¡Estoy muy bien, gracias!</span>
              </motion.div>
            </motion.div>
          </div>
        );
      
      case 'voice-video-calls':
        return (
          <div className="relative w-full h-full bg-slate-800 flex flex-col justify-between p-4 pb-8 overflow-hidden">
            <div className="absolute inset-0 opacity-40 mix-blend-overlay">
               <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600"></div>
            </div>
            <div className="relative z-10 flex justify-between items-center text-white">
              <span className="text-xs font-medium bg-black/30 px-2 py-1 rounded-full">HD Call</span>
              <span className="text-xs font-medium">04:23</span>
            </div>
            
            <div className="relative z-10 flex flex-col items-center gap-6">
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }} 
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-32 h-32 rounded-full border-4 border-white/20 overflow-hidden"
              >
                <div className="w-full h-full bg-gradient-to-tr from-blue-400 to-indigo-500 flex items-center justify-center text-white text-4xl font-bold">A</div>
              </motion.div>
              <div className="text-center">
                <h3 className="text-white font-bold text-lg">Aarav Patel</h3>
                <p className="text-white/70 text-sm">Clear Voice Active</p>
              </div>
            </div>

            <div className="relative z-10 flex justify-center gap-4 bg-black/40 p-4 rounded-3xl backdrop-blur-md">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white"><Mic size={20} /></div>
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white"><Video size={20} /></div>
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-red-500/50"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"></path><line x1="23" y1="1" x2="1" y2="23"></line></svg></div>
            </div>
          </div>
        );

      case 'rich-messaging':
        return (
          <div className="flex flex-col gap-4 p-4 h-full justify-end pb-8">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl rounded-bl-none p-2 shadow-sm w-[70%]">
              <div className="w-full h-24 bg-gray-200 rounded-xl flex items-center justify-center text-gray-400 mb-2">
                <ImageIcon size={24} />
              </div>
              <p className="text-xs text-gray-600 px-1">Check out this photo!</p>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="bg-brand-blue text-white rounded-2xl rounded-br-none p-3 shadow-sm w-[75%] self-end flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"><Music size={14} /></div>
              <div className="flex-1 flex items-center gap-1">
                {[1, 2, 3, 2, 1, 4, 2, 1].map((h, i) => (
                  <motion.div key={i} animate={{ height: [8, h * 6, 8] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }} className="w-1 bg-white rounded-full"></motion.div>
                ))}
              </div>
              <span className="text-[10px]">0:12</span>
            </motion.div>
            
            <div className="relative mt-2">
              <div className="w-full bg-white border border-gray-100 h-12 rounded-full px-4 flex items-center justify-between shadow-sm">
                <span className="text-gray-400 text-xs">Type a message...</span>
                <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center text-white">
                  <Send size={14} />
                </div>
              </div>
            </div>
          </div>
        );

      case 'live-location':
        return (
          <div className="relative w-full h-full bg-[#E5E9DF] overflow-hidden">
            {/* Mock Map Background */}
            <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.2\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
            
            <div className="absolute inset-0 flex items-center justify-center">
               <motion.div 
                 animate={{ scale: [1, 2.5], opacity: [0.5, 0] }} 
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="absolute w-16 h-16 bg-blue-500 rounded-full"
               ></motion.div>
               <motion.div 
                 animate={{ scale: [1, 1.8], opacity: [0.8, 0] }} 
                 transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                 className="absolute w-16 h-16 bg-blue-500 rounded-full"
               ></motion.div>
               
               <div className="relative z-10 w-12 h-12 bg-white rounded-full p-1 shadow-lg flex items-center justify-center">
                 <div className="w-full h-full bg-brand-blue rounded-full flex items-center justify-center text-white"><MapPin size={18} /></div>
               </div>
            </div>

            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl p-4 shadow-xl">
              <h4 className="font-bold text-sm mb-1">Sharing Live Location</h4>
              <p className="text-xs text-gray-500 mb-3">Updated just now</p>
              <div className="w-full bg-red-50 text-red-600 py-2 rounded-xl text-center text-xs font-bold">Stop Sharing</div>
            </div>
          </div>
        );

      case 'polls-reactions':
        return (
          <div className="flex flex-col gap-4 p-4 h-full justify-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-2xl p-4 shadow-md w-full">
              <div className="flex items-center gap-2 mb-4">
                <BarChart2 size={16} className="text-brand-blue" />
                <span className="font-bold text-sm">Where should we meet?</span>
              </div>
              
              <div className="space-y-3">
                <div className="relative h-8 bg-gray-50 rounded-lg overflow-hidden flex items-center px-3 text-xs font-medium z-0">
                  <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} transition={{ delay: 0.5, duration: 1 }} className="absolute left-0 top-0 bottom-0 bg-blue-100 -z-10"></motion.div>
                  <span className="flex-1">Central Park Cafe</span>
                  <span>65%</span>
                </div>
                
                <div className="relative h-8 bg-gray-50 rounded-lg overflow-hidden flex items-center px-3 text-xs font-medium z-0">
                  <motion.div initial={{ width: 0 }} animate={{ width: '20%' }} transition={{ delay: 0.7, duration: 1 }} className="absolute left-0 top-0 bottom-0 bg-blue-100 -z-10"></motion.div>
                  <span className="flex-1">Downtown Diner</span>
                  <span>20%</span>
                </div>

                <div className="relative h-8 bg-gray-50 rounded-lg overflow-hidden flex items-center px-3 text-xs font-medium z-0">
                  <motion.div initial={{ width: 0 }} animate={{ width: '15%' }} transition={{ delay: 0.9, duration: 1 }} className="absolute left-0 top-0 bottom-0 bg-blue-100 -z-10"></motion.div>
                  <span className="flex-1">Pizza Place</span>
                  <span>15%</span>
                </div>
              </div>
              
              <div className="mt-4 text-center text-[10px] text-gray-400">12 total votes</div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} className="bg-white rounded-full px-4 py-2 shadow-lg flex gap-3 self-center mt-4 border border-gray-100">
              <motion.span whileHover={{ scale: 1.2 }} className="text-lg cursor-pointer">👍</motion.span>
              <motion.span whileHover={{ scale: 1.2 }} className="text-lg cursor-pointer">❤️</motion.span>
              <motion.span whileHover={{ scale: 1.2 }} className="text-lg cursor-pointer">😂</motion.span>
              <motion.span whileHover={{ scale: 1.2 }} className="text-lg cursor-pointer">🎉</motion.span>
            </motion.div>
          </div>
        );

      case 'groups-channels':
        return (
          <div className="flex flex-col h-full bg-slate-50">
            <div className="bg-white pt-10 pb-4 px-4 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-green-400 to-brand-green rounded-full flex items-center justify-center text-white"><Users size={20} /></div>
              <div>
                <h3 className="font-bold text-sm">Family & Friends</h3>
                <p className="text-[10px] text-gray-500">24 members, 5 online</p>
              </div>
            </div>
            
            <div className="flex-1 p-4 flex flex-col justify-end gap-3 pb-8">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="self-center bg-blue-50 text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full">
                Rahul joined the group
              </motion.div>
              
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-orange-400 shrink-0"></div>
                <div className="bg-white rounded-2xl rounded-tl-none p-2 shadow-sm text-xs w-[75%]">
                  <span className="font-bold text-orange-600 mb-1 block">Aisha</span>
                  Hey everyone! Are we still meeting this weekend?
                </div>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }} className="self-end bg-brand-blue text-white rounded-2xl rounded-tr-none p-2 shadow-sm text-xs w-[70%]">
                Yes! Let's decide the place using a poll.
              </motion.div>
            </div>
          </div>
        );

      default:
        return <div className="flex items-center justify-center h-full text-gray-400 text-sm">Feature Mockup</div>;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', damping: 20 }}
      className="relative w-[300px] h-[600px] bg-white rounded-[40px] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.2)] border-[8px] border-slate-900 overflow-hidden flex flex-col"
    >
      {/* Top Notch */}
      <div className="absolute top-0 inset-x-0 h-6 bg-slate-900 rounded-b-2xl w-32 mx-auto z-50"></div>
      
      {/* Mockup Content */}
      <div className="flex-1 bg-gray-50 overflow-hidden relative">
        {renderMockupContent()}
      </div>
      
      {/* Home Indicator */}
      <div className="absolute bottom-2 inset-x-0 flex justify-center z-50">
        <div className="w-24 h-1 bg-black/20 rounded-full"></div>
      </div>
    </motion.div>
  );
};

export default FeatureMockup;
