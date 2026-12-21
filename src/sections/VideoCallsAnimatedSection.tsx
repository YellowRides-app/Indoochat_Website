import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '../components/ui/ScrollReveal';
import PhoneFrame from '../components/ui/PhoneFrame';
import { Video, Users, MonitorPlay, MessageSquare, ShieldCheck, Mic, Volume2, PhoneOff, MoreHorizontal, Lock, RefreshCcw, Wand2 } from 'lucide-react';

const VideoCallsAnimatedSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <ScrollReveal direction="up" delay={0}>
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-2 mb-6">
                <Video size={16} className="text-blue-600" />
                <span className="text-sm font-semibold text-blue-600">Voice & Video Calls</span>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
                Stay closer with <br className="hidden lg:block" />
                <span className="text-brand-blue">I</span>
                <span className="text-brand-red">n</span>
                <span className="text-brand-yellow">d</span>
                <span className="text-brand-blue">o</span>
                <span className="text-brand-blue">o</span>
                <span className="text-brand-green">C</span>
                <span className="text-brand-green">h</span>
                <span className="text-brand-blue">a</span>
                <span className="text-brand-blue">t</span>
                <br className="hidden lg:block" /> voice & video calls
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-lg font-medium">
                Make crystal-clear voice and video calls with real-time translation. Whether it's a group call with friends or a quick call with family, distance feels closer than ever.
              </p>
            </ScrollReveal>

            {/* Features Grid */}
            <ScrollReveal direction="up" delay={0.3}>
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 mb-10">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 text-blue-600">
                    <Users size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">Group Calls</h4>
                  <p className="text-sm text-slate-500 font-medium">Up to 32 people</p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-4 text-green-600">
                    <MonitorPlay size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">HD Quality</h4>
                  <p className="text-sm text-slate-500 font-medium">Crystal clear video</p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-4 text-purple-600">
                    <Mic size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">Clear Voice</h4>
                  <p className="text-sm text-slate-500 font-medium">No background noise</p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-4 text-red-600">
                    <ShieldCheck size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1">End-to-End Encrypted</h4>
                  <p className="text-sm text-slate-500 font-medium">Your privacy is safe</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.4}>
              <div className="inline-block">
                <a href="#" className="inline-flex items-center text-blue-600 font-bold hover:text-blue-700 transition-colors group">
                  Learn more 
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </a>
                <div className="w-12 h-0.5 bg-green-500 mt-1"></div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Content - Phone Mockup with Framer Animation */}
          <div className="relative flex justify-center lg:justify-end">
            
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50/50 rounded-full blur-[80px] -z-10"></div>

            <motion.div 
              className="relative"
              animate={{ y: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            >
              <PhoneFrame screenClassName="bg-black" statusBar="light" time="12:30">
              {/* Screen Content */}
              <div className="absolute inset-0">
                
                {/* Video Feed Background */}
                <img 
                  loading="lazy" decoding="async" src="/video_call_family.webp" 
                  alt="Family Video Call" 
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* UI Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80 flex flex-col pt-[50px] pb-8 px-4">
                  
                  {/* Top Badges */}
                  <div className="flex justify-between items-center mt-3 z-10">
                    <div className="w-10"></div> {/* Spacer */}
                    <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md rounded-full px-3 py-1.5 ml-6 text-[11px] font-medium text-white shadow-sm border border-white/10">
                      <Lock size={12} className="text-green-400" /> End-to-end Encrypted
                    </div>
                    <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md rounded-full px-3 py-1.5 text-xs font-bold text-white shadow-sm border border-white/10">
                      <Users size={12} /> 4
                    </div>
                  </div>

                  {/* Right Side Floating Buttons */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-10">
                    <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white cursor-pointer hover:bg-black/60 transition-colors border border-white/10 shadow-lg">
                      <RefreshCcw size={18} />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white cursor-pointer hover:bg-black/60 transition-colors border border-white/10 shadow-lg">
                      <Wand2 size={18} />
                    </div>
                  </div>

                  {/* Main Bubble (Hindi) */}
                  <motion.div 
                    className="absolute top-[45%] left-4 bg-white rounded-2xl rounded-bl-none px-4 py-3 shadow-xl max-w-[180px] z-20"
                    initial={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.5, type: "spring" }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[18px] leading-none">🇮🇳</span>
                      <span className="text-[13px] font-bold text-slate-800 leading-none tracking-tight">आप कैसे हैं?</span>
                    </div>
                    <p className="text-[12px] text-slate-500 font-medium pl-6 leading-none">How are you?</p>
                  </motion.div>

                  {/* Bottom Section (PIP Videos + Controls) */}
                  <div className="mt-auto flex flex-col gap-4 z-10">
                    
                    {/* PIP Videos Container */}
                    <div className="flex gap-3 px-1">
                      {/* Left PIP (Man) */}
                      <div className="relative flex-1 aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-800/20">
                        <img loading="lazy" decoding="async" src="/video_call_man.webp" className="absolute inset-0 w-full h-full object-cover" />
                        
                        {/* Translation Bubble for Man */}
                        <motion.div 
                          className="absolute bottom-2 left-2 right-2 bg-white rounded-[16px] rounded-bl-none px-3 py-2.5 shadow-xl"
                          initial={{ opacity: 1, scale: 1, y: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ delay: 1.5, type: "spring" }}
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-base leading-none">🇫🇷</span>
                            <span className="text-[11px] font-bold text-slate-800 leading-none">Je vais bien!</span>
                          </div>
                          <p className="text-[10px] text-slate-500 font-medium pl-5 leading-none">I'm good!</p>
                        </motion.div>
                      </div>

                      {/* Right PIP (Woman) */}
                      <div className="relative flex-1 aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-800/20">
                        <img loading="lazy" decoding="async" src="/video_call_woman.webp" className="absolute inset-0 w-full h-full object-cover" />
                        
                        {/* Translation Bubble for Woman */}
                        <motion.div 
                          className="absolute bottom-2 left-2 right-2 bg-white rounded-[16px] rounded-br-none px-3 py-2.5 shadow-xl"
                          initial={{ opacity: 1, scale: 1, y: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ delay: 2.5, type: "spring" }}
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-base leading-none">🇪🇸</span>
                            <span className="text-[11px] font-bold text-slate-800 leading-none">¡Muy bien!</span>
                          </div>
                          <p className="text-[10px] text-slate-500 font-medium pl-5 leading-none">I'm very good!</p>
                        </motion.div>
                      </div>
                    </div>

                    {/* Bottom Controls */}
                    <div className="flex justify-between items-center bg-[#1c1c1e] rounded-3xl px-5 py-3.5 mx-1 shadow-2xl">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white/60 cursor-pointer hover:bg-white/10 hover:text-white transition-colors">
                        <MoreHorizontal size={22} />
                      </div>
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-white/10 transition-colors">
                        <Video size={22} />
                      </div>
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-slate-900 cursor-pointer shadow-lg hover:scale-105 transition-transform">
                        <Mic size={22} />
                      </div>
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-white/10 transition-colors">
                        <Volume2 size={22} />
                      </div>
                      <div className="w-12 h-12 rounded-full bg-[#ff3b30] flex items-center justify-center text-white cursor-pointer shadow-lg hover:scale-105 transition-transform">
                        <PhoneOff size={22} />
                      </div>
                    </div>

                  </div>

                </div>
              </div>
              </PhoneFrame>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default VideoCallsAnimatedSection;
