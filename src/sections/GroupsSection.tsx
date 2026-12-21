import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ui/ScrollReveal';
import { ArrowRight, Image as ImageIcon, Camera, Smile, MoreVertical, Mic } from 'lucide-react';
import PhoneFrame from '../components/ui/PhoneFrame';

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
            <ScrollReveal direction="left" width="fit-content" className="relative z-10">
              
              {/* Phone Frame */}
              <PhoneFrame screenClassName="bg-white" statusBar="dark" time="12:30">
                {/* Header */}
                <div className="bg-white px-3 pb-3 pt-1 border-b border-slate-100 flex items-center gap-3 z-10 shrink-0">
                  <ArrowRight size={20} className="text-slate-600 rotate-180" />
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-blue/20 to-brand-green/20 flex items-center justify-center overflow-hidden flex-shrink-0">
                    <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Group" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h3 className="font-bold text-[16px] text-slate-900 truncate">Best Friends</h3>
                    <p className="text-[12px] text-slate-500 truncate">Ayesha, Maya, Ishaan, You</p>
                  </div>
                  <MoreVertical size={18} className="text-slate-600 flex-shrink-0" />
                </div>

                {/* Chat Area */}
                <div className="flex-1 min-h-0 overflow-hidden bg-slate-50 px-3 py-3 flex flex-col justify-end gap-2.5">
                  {/* Photo message */}
                  <div className="self-end w-[78%] rounded-2xl rounded-tr-md bg-[#DCF8C6] p-1.5 shadow-sm">
                    <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Trip" className="w-full h-36 object-cover rounded-xl" />
                    <div className="flex items-center justify-between px-1 pt-1">
                      <span className="text-[12px] bg-white/70 px-1.5 rounded-full font-semibold">❤️ 3</span>
                      <span className="text-[11px] text-slate-500">10:41</span>
                    </div>
                  </div>
                  <div className="self-start max-w-[82%] bg-white px-3 pt-2 pb-1.5 rounded-2xl rounded-tl-md shadow-sm">
                    <p className="text-[13px] font-bold text-red-500">Ayesha</p>
                    <p className="text-[15px] leading-snug text-slate-800">OMG yes, I miss you all 😭</p>
                    <p className="text-[11px] text-slate-400 text-right mt-0.5">10:42</p>
                  </div>
                  <div className="self-start max-w-[82%] bg-white px-3 pt-2 pb-1.5 rounded-2xl rounded-tl-md shadow-sm">
                    <p className="text-[13px] font-bold text-brand-blue">Maya</p>
                    <p className="text-[15px] leading-snug text-slate-800">Let's do this again soon?</p>
                    <p className="text-[11px] text-slate-400 text-right mt-0.5">10:42</p>
                  </div>
                  <div className="self-start max-w-[82%] bg-white px-3 pt-2 pb-1.5 rounded-2xl rounded-tl-md shadow-sm">
                    <p className="text-[13px] font-bold text-pink-500">Ishaan</p>
                    <p className="text-[15px] leading-snug text-slate-800">Ready when you are! 😎</p>
                    <p className="text-[11px] text-slate-400 text-right mt-0.5">10:45</p>
                  </div>
                </div>

                {/* Input Area */}
                <div className="shrink-0 bg-white border-t border-slate-100 px-2 flex items-center gap-2 z-20 pb-7 pt-2">
                  <div className="flex-1 bg-slate-100 h-11 rounded-full flex items-center px-3.5 gap-2.5">
                    <Smile size={18} className="text-slate-400" />
                    <span className="text-[15px] text-slate-400 flex-1">Message</span>
                    <ImageIcon size={18} className="text-slate-400" />
                    <Camera size={18} className="text-slate-400" />
                  </div>
                  <div className="w-11 h-11 bg-brand-green rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-md cursor-pointer">
                    <Mic size={20} />
                  </div>
                </div>
              </PhoneFrame>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GroupsSection;
