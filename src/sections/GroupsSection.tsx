import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ui/ScrollReveal';
import { ArrowRight, Image as ImageIcon, Camera, Smile, MoreVertical } from 'lucide-react';

const GroupsSection = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-green/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
          
          {/* Left: Content */}
          <div className="flex-1 text-center lg:text-left">
            <ScrollReveal direction="right">
              <h2 className="font-heading font-extrabold text-5xl md:text-6xl text-slate-900 leading-tight mb-6">
                Vibrant <br />
                Communities & <br />
                <span className="text-brand-green">Effortless Groups</span>
              </h2>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed font-medium max-w-lg mx-auto lg:mx-0">
                Connect with hundreds of friends, family, or colleagues instantly. With live translation in 400+ languages, everyone stays in the loop no matter what language they speak.
              </p>
              
              <Link to="/features" className="inline-flex items-center gap-2 font-bold text-brand-green border-b-2 border-brand-green pb-1 hover:text-emerald-500 hover:border-emerald-500 transition-colors">
                Learn more <ArrowRight size={18} />
              </Link>
            </ScrollReveal>
          </div>

          {/* Right: CSS Mobile Mockup */}
          <div className="flex-1 w-full relative perspective-1000 flex justify-center lg:justify-end mt-16 lg:mt-0">
            <ScrollReveal direction="left" className="relative z-10 w-full max-w-[320px]">
              
              {/* Phone Frame */}
              <div className="bg-white rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.1)] border-[8px] border-slate-100 h-[650px] flex flex-col overflow-hidden relative">
                
                {/* Status Bar */}
                <div className="h-12 bg-white flex items-center justify-between px-6 text-[10px] font-bold text-slate-900 z-10">
                  <span>12:30</span>
                  <div className="flex gap-1.5 items-center">
                    <div className="w-4 h-3 bg-slate-900 rounded-sm"></div>
                    <div className="w-3 h-3 rounded-full bg-slate-900"></div>
                  </div>
                </div>

                {/* Header */}
                <div className="bg-white px-4 pb-4 border-b border-slate-100 flex items-center gap-3 z-10">
                  <ArrowRight size={20} className="text-slate-600 rotate-180" />
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-blue/20 to-brand-green/20 flex items-center justify-center overflow-hidden flex-shrink-0">
                    <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Group" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h3 className="font-bold text-sm text-slate-900 truncate">Best Friends</h3>
                    <p className="text-[10px] text-slate-500 truncate">Ayesha, Christos, You</p>
                  </div>
                  <MoreVertical size={18} className="text-slate-600 flex-shrink-0" />
                </div>

                {/* Chat Area */}
                <div className="flex-1 bg-slate-50/50 p-4 flex flex-col gap-4 overflow-y-auto relative z-10">
                  
                  {/* Floating Image Message outside boundaries for 3D effect */}
                  <div className="absolute -right-16 top-4 w-60 bg-white p-2 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 z-30 border border-slate-100">
                     <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Trip" className="w-full h-32 object-cover rounded-xl mb-2" />
                     <div className="flex items-center gap-1 px-1">
                       <span className="text-[10px] bg-slate-100 px-1.5 rounded-full font-bold">❤️ 3</span>
                     </div>
                  </div>

                  <div className="mt-40"></div> {/* Spacer for floating image */}

                  {/* Message 1 */}
                  <div className="self-start max-w-[85%] bg-white p-3 rounded-2xl rounded-tl-none shadow-sm relative z-20">
                    <p className="text-[11px] font-bold text-red-500 mb-1">Ayesha</p>
                    <p className="text-sm text-slate-800">OMG yes, I miss you all</p>
                    <p className="text-[9px] text-slate-400 text-right mt-1">10:42</p>
                  </div>

                  {/* Message 2 */}
                  <div className="self-start max-w-[85%] bg-white p-3 rounded-2xl rounded-tl-none shadow-sm relative z-20">
                    <p className="text-[11px] font-bold text-brand-blue mb-1">Maya</p>
                    <p className="text-sm text-slate-800">Let's do this again soon?</p>
                    <p className="text-[9px] text-slate-400 text-right mt-1">10:42</p>
                  </div>

                  {/* Message 3 */}
                  <div className="self-start max-w-[85%] bg-white p-3 rounded-2xl rounded-tl-none shadow-sm relative z-20">
                    <p className="text-[11px] font-bold text-pink-500 mb-1">Ishaan</p>
                    <p className="text-sm text-slate-800">Ready when you are!</p>
                    <p className="text-[9px] text-slate-400 text-right mt-1">10:45</p>
                  </div>
                  
                  {/* Floating Avatar Emoji */}
                  <div className="absolute left-[-24px] bottom-10 w-16 h-16 transform -rotate-12 z-30">
                     <div className="w-16 h-16 bg-white rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.15)] border border-slate-100 flex items-center justify-center text-3xl">
                       😎
                     </div>
                  </div>
                </div>

                {/* Input Area */}
                <div className="h-20 bg-white border-t border-slate-100 px-4 flex items-center gap-3 z-20 pb-4 pt-2">
                  <div className="flex-1 bg-slate-100 h-10 rounded-full flex items-center px-4 gap-2">
                    <Smile size={18} className="text-slate-400" />
                    <span className="text-sm text-slate-400 flex-1">Message</span>
                    <ImageIcon size={18} className="text-slate-400" />
                    <Camera size={18} className="text-slate-400" />
                  </div>
                  <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-md cursor-pointer">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M11.999 1.993C6.486 1.993 2 6.48 2 11.993c0 5.514 4.486 10 9.999 10 5.514 0 10-4.486 10-10 0-5.513-4.486-10-10-10zM12 15.993c-1.895 0-3.52-1.328-3.914-3.176l-1.956.417c.548 2.572 2.81 4.426 5.433 4.426 2.624 0 4.887-1.854 5.435-4.428l-1.957-.417c-.394 1.849-2.02 3.178-3.915 3.178z"/></svg>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GroupsSection;
