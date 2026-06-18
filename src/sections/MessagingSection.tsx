import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';
import { FileText, Camera, Image, Music, MapPin, User } from 'lucide-react';

const MessagingSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl space-y-32">

        {/* ROW 1 */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 lg:pr-12">
            <ScrollReveal direction="left">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-black mb-6">
                Understand Every Message Instantly
              </h2>
              <p className="text-lg text-text-body leading-relaxed mb-6">
                Tap any message to see its translation. Original language detected automatically. Works offline for major Indian languages.
              </p>
              <div className="w-12 h-1 bg-brand-blue rounded-full"></div>
            </ScrollReveal>
          </div>
          <div className="flex-1 flex justify-center perspective-1000">
            <ScrollReveal direction="right">
              <div className="relative w-[280px] h-[560px] bg-dark-bg rounded-[44px] border-[8px] border-[#1a1a2a] shadow-2xl overflow-hidden shrink-0">
                <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
                  <div className="w-32 h-6 bg-[#1a1a2a] rounded-b-2xl"></div>
                </div>
                <div className="absolute inset-0 bg-white pt-10 pb-4 px-4 flex flex-col justify-center bg-[#E5DDD5]" style={{ backgroundImage: 'url("https://transparenttextures.com/patterns/cubes.png")' }}>
                  <div className="bg-white rounded-lg rounded-tl-none p-3 shadow-sm mb-2 max-w-[85%] relative">
                    <p className="text-[15px] text-gray-800">Namaste! Kya haal hai?</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-2.5 shadow-sm max-w-[85%] animate-pulse">
                    <span className="text-[11px] font-bold text-brand-blue uppercase mb-1 block">Translated from Hindi</span>
                    <p className="text-[15px] text-gray-900 font-medium">Hello! How are you?</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          <div className="flex-1 flex justify-center perspective-1000">
            <ScrollReveal direction="left">
              <div className="relative w-[280px] h-[560px] bg-dark-bg rounded-[44px] border-[8px] border-[#1a1a2a] shadow-2xl overflow-hidden shrink-0">
                <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
                  <div className="w-32 h-6 bg-[#1a1a2a] rounded-b-2xl"></div>
                </div>
                <div className="absolute inset-0 bg-[#E5DDD5] pt-10 flex flex-col justify-end" style={{ backgroundImage: 'url("https://transparenttextures.com/patterns/cubes.png")' }}>
                  {/* Bottom Sheet Attachment Picker Mockup */}
                  <div className="bg-white rounded-t-3xl p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] h-[300px]">
                    <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6"></div>
                    <div className="grid grid-cols-3 gap-y-6 gap-x-4">
                      {/* Icons mockup */}
                      {[
                        { color: 'bg-[#7052FF]', name: 'Document', icon: <FileText size={20} /> },
                        { color: 'bg-[#FF3B70]', name: 'Camera', icon: <Camera size={20} /> },
                        { color: 'bg-[#A864FF]', name: 'Gallery', icon: <Image size={20} /> },
                        { color: 'bg-[#FF7A00]', name: 'Audio', icon: <Music size={20} /> },
                        { color: 'bg-[#00D154]', name: 'Location', icon: <MapPin size={20} /> },
                        { color: 'bg-[#0084FF]', name: 'Contact', icon: <User size={20} /> }
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col items-center">
                          <div className={`w-14 h-14 rounded-full ${item.color} mb-2 flex items-center justify-center text-white shadow-md hover:scale-105 transition-transform cursor-pointer`}>
                            {item.icon}
                          </div>
                          <span className="text-[12px] text-gray-600 font-medium">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
          <div className="flex-1 lg:pl-12">
            <ScrollReveal direction="right">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-black mb-6">
                Share More Than Words
              </h2>
              <p className="text-lg text-text-body leading-relaxed mb-6">
                Photos, videos, voice notes, documents up to 2GB, contact cards, live locations, and interactive polls — all secured with end-to-end encryption.
              </p>
              <div className="w-12 h-1 bg-brand-green rounded-full"></div>
            </ScrollReveal>
          </div>
        </div>

        {/* ROW 3 */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 lg:pr-12">
            <ScrollReveal direction="left">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-black mb-6">
                Groups That Break Language Barriers
              </h2>
              <p className="text-lg text-text-body leading-relaxed mb-6">
                In <span className="notranslate">Indoochat</span> groups, each member reads messages in their own preferred language. A Hindi speaker and Tamil speaker can finally chat freely in the same group.
              </p>
              <div className="w-12 h-1 bg-brand-yellow rounded-full"></div>
            </ScrollReveal>
          </div>
          <div className="flex-1 flex justify-center perspective-1000">
            <ScrollReveal direction="right">
              <div className="relative w-[280px] h-[560px] bg-dark-bg rounded-[44px] border-[8px] border-[#1a1a2a] shadow-2xl overflow-hidden shrink-0">
                <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-20">
                  <div className="w-32 h-6 bg-[#1a1a2a] rounded-b-2xl"></div>
                </div>
                <div className="absolute inset-0 bg-[#E5DDD5] pt-12 p-3 flex flex-col gap-3" style={{ backgroundImage: 'url("https://transparenttextures.com/patterns/cubes.png")' }}>
                  {/* Group Chat Mockup */}
                  <div className="flex flex-col items-start w-full">
                    <div className="bg-white rounded-lg rounded-tl-none p-2 pb-3 shadow-sm max-w-[85%] relative">
                      <span className="text-[12px] font-bold text-orange-500 block mb-1">Amit (Hindi)</span>
                      <p className="text-[14px] text-gray-800">मुझे लगता है कि हमें अगले सप्ताह लॉन्च करना चाहिए।</p>
                    </div>
                    <div className="bg-blue-50 border border-blue-100 rounded-xl rounded-tl-sm px-3 py-2 mt-1 shadow-sm max-w-[85%]">
                      <p className="text-[12px] text-blue-600 font-medium leading-tight">
                        Translated • I think we should launch next week.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start w-full mt-2">
                    <div className="bg-white rounded-lg rounded-tl-none p-2 pb-3 shadow-sm max-w-[85%] relative">
                      <span className="text-[12px] font-bold text-purple-500 block mb-1">Karthik (Tamil)</span>
                      <p className="text-[14px] text-gray-800 leading-snug">ஆம், மார்க்கெட்டிங் பொருட்கள் தயாராக உள்ளன.</p>
                    </div>
                    <div className="bg-blue-50 border border-blue-100 rounded-xl rounded-tl-sm px-3 py-2 mt-1 shadow-sm max-w-[85%]">
                      <p className="text-[12px] text-blue-600 font-medium leading-tight">
                        Translated • Yes, the marketing materials are ready.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#DCF8C6] rounded-lg rounded-tr-none p-2.5 shadow-sm max-w-[85%] self-end mt-3">
                    <p className="text-[14px] text-gray-800">Great! Let's schedule a meeting tomorrow.</p>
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

export default MessagingSection;
