import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';
import { Monitor, Download, CheckCircle2, Search, Phone, Video, MoreVertical, Paperclip, Send } from 'lucide-react';

const DesktopAppSection = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-yellow/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-green/5 rounded-full blur-[80px] -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left: CSS Mockup */}
          <div className="flex-1 w-full relative perspective-1000 flex justify-center mt-12 lg:mt-0">
            <ScrollReveal direction="right" className="w-full">
              {/* Main App Window */}
              <div className="relative w-full aspect-[4/3] bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-200 overflow-hidden flex transform rotate-y-[5deg] rotate-x-[2deg]">
                
                {/* Sidebar */}
                <div className="w-1/3 bg-slate-50 border-r border-slate-200 flex flex-col">
                  {/* Header */}
                  <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-100">
                    <div className="w-8 h-8 rounded-full bg-brand-blue/20"></div>
                    <div className="flex gap-3 text-slate-500">
                      <div className="w-4 h-4 rounded-full bg-slate-300"></div>
                      <div className="w-4 h-4 rounded-full bg-slate-300"></div>
                    </div>
                  </div>
                  {/* Search */}
                  <div className="p-3">
                    <div className="bg-white rounded-lg h-8 flex items-center px-3 border border-slate-200">
                      <Search size={14} className="text-slate-400" />
                      <div className="h-2 w-16 bg-slate-200 rounded ml-2"></div>
                    </div>
                  </div>
                  {/* Chat List */}
                  <div className="flex-1 overflow-hidden px-2 space-y-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className={`flex items-center gap-3 p-2 rounded-lg ${i === 1 ? 'bg-blue-50' : 'hover:bg-slate-100'}`}>
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0"></div>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <div className="h-2.5 w-20 bg-slate-300 rounded"></div>
                            <div className="h-2 w-8 bg-slate-200 rounded"></div>
                          </div>
                          <div className="h-2 w-full bg-slate-200 rounded"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main Chat Area */}
                <div className="flex-1 bg-[#F0F4FF] flex flex-col relative">
                  {/* Chat Header */}
                  <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
                        <img loading="lazy" decoding="async" src="https://i.pravatar.cc/150?img=47" alt="Avatar" className="w-full h-full object-cover opacity-80" />
                      </div>
                      <div>
                        <div className="h-3 w-24 bg-slate-300 rounded mb-1"></div>
                        <div className="h-2 w-12 bg-brand-green/50 rounded"></div>
                      </div>
                    </div>
                    <div className="flex gap-4 text-slate-400">
                      <Video size={18} />
                      <Phone size={18} />
                      <MoreVertical size={18} />
                    </div>
                  </div>
                  
                  {/* Chat Messages */}
                  <div className="flex-1 p-6 flex flex-col gap-4">
                    <div className="self-start max-w-[70%] bg-white p-3 rounded-2xl rounded-tl-none shadow-sm">
                      <div className="h-2.5 w-48 bg-slate-300 rounded mb-2"></div>
                      <div className="h-2.5 w-32 bg-slate-300 rounded"></div>
                    </div>
                    
                    <div className="self-end max-w-[70%] bg-brand-blue p-3 rounded-2xl rounded-tr-none shadow-sm">
                      <div className="h-2.5 w-40 bg-white/80 rounded mb-2"></div>
                      <div className="h-2.5 w-24 bg-white/60 rounded"></div>
                    </div>

                    <div className="self-start max-w-[70%] bg-white p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-3">
                       <div className="w-10 h-10 bg-red-100 rounded flex items-center justify-center text-red-500 font-bold text-xs">PDF</div>
                       <div>
                         <div className="h-2.5 w-24 bg-slate-700 rounded mb-1"></div>
                         <div className="h-2 w-12 bg-slate-400 rounded"></div>
                       </div>
                    </div>
                  </div>

                  {/* Input Box */}
                  <div className="h-16 bg-white border-t border-slate-200 flex items-center px-4 gap-4">
                    <Paperclip size={20} className="text-slate-400" />
                    <div className="flex-1 h-10 bg-slate-100 rounded-xl"></div>
                    <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center text-white">
                      <Send size={16} className="ml-1" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Video Call Window */}
              <div className="absolute -right-8 top-12 w-56 h-80 bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 flex flex-col overflow-hidden transform rotate-6 hover:rotate-0 transition-transform duration-500 z-20">
                <div className="flex-1 bg-slate-800 relative">
                  {/* Video placeholder */}
                  <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Video Call" className="w-full h-full object-cover opacity-80" />
                  <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-md">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] text-white font-bold">12:04</span>
                  </div>
                </div>
                <div className="h-20 bg-slate-900 flex items-center justify-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                    <Phone size={20} className="text-white transform rotate-[135deg]" />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-brand-green flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                    <Video size={20} className="text-white" />
                  </div>
                </div>
              </div>

            </ScrollReveal>
          </div>

          {/* Right: Content */}
          <div className="flex-1 text-center lg:text-left">
            <ScrollReveal direction="left">
              <h2 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl text-slate-900 leading-tight mb-6">
                Take <span className="inline-block">
                  <span className="text-[#4285F4]">I</span>
                  <span className="text-[#EA4335]">n</span>
                  <span className="text-[#FBBC04]">d</span>
                  <span className="text-[#4285F4]">o</span>
                  <span className="text-[#4285F4]">o</span>
                  <span className="text-[#34A853]">C</span>
                  <span className="text-[#34A853]">h</span>
                  <span className="text-[#4285F4]">a</span>
                  <span className="text-[#4285F4]">t</span>
                </span> to <br className="hidden lg:block" />
                <span className="text-black">Your Desktop</span>
              </h2>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed font-medium max-w-xl mx-auto lg:mx-0">
                Experience seamless messaging, crystal-clear WebRTC video calls, and instant real-time translation right from your computer. Syncs perfectly with your mobile device.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <button className="flex items-center justify-center gap-3 bg-brand-green text-slate-900 font-bold px-8 py-4 rounded-xl hover:bg-emerald-400 transition-colors shadow-lg hover:shadow-emerald-400/20 active:scale-95 w-full sm:w-auto">
                  <Monitor size={20} />
                  Download Windows app
                  <Download size={18} className="ml-2 opacity-70" />
                </button>
                <button className="flex items-center justify-center gap-3 bg-white text-slate-900 font-bold px-8 py-4 rounded-xl hover:bg-slate-50 transition-colors shadow-md border border-slate-200 active:scale-95 w-full sm:w-auto">
                  Mac OS
                </button>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start text-sm font-semibold text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-green" /> End-to-end encrypted
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-green" /> Syncs instantly
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DesktopAppSection;
