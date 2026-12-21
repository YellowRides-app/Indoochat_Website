import React, { useEffect, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Plus, Minus, ArrowRight } from 'lucide-react';
import { featuresData, FeatureSection } from '../data/featuresData';
import RichFeatureMockup from '../components/ui/RichFeatureMockup';

const FeatureDetailPage = () => {
  const { featureId } = useParams();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [featureId]);

  if (!featureId || !featuresData[featureId]) {
    return <Navigate to="/features" replace />;
  }

  const feature = featuresData[featureId];

  return (
    <div className="bg-white min-h-screen">
      {/* Sections Map */}
      {feature.sections.map((section: FeatureSection, index: number) => {
        const isHero = section.layout === 'hero';
        const isTextRight = section.layout === 'right';

        return (
          <section 
            key={section.id} 
            className={`relative py-24 lg:py-32 overflow-hidden ${isHero ? 'pt-32 lg:pt-40' : ''}`}
            style={{ backgroundColor: section.backgroundColor }}
          >
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
              <div className={`flex flex-col ${isTextRight ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 lg:gap-24`}>
                
                {/* Text Content */}
                <div className="flex-1 w-full text-center lg:text-left">
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight ${isHero ? 'text-[44px] md:text-[56px] lg:text-[72px]' : 'text-3xl md:text-4xl'}`}
                  >
                    {section.title}
                  </motion.h2>
                  
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-slate-600 leading-relaxed font-medium max-w-2xl mx-auto lg:mx-0 mb-8"
                  >
                    {section.description}
                  </motion.p>

                  {section.featuresList && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ delay: 0.2 }}
                      className="flex flex-col gap-3 mb-8 items-center lg:items-start"
                    >
                      {section.featuresList.map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-green-600 shrink-0">
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <span className="text-slate-700 font-bold">{item}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {section.buttonText && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ delay: 0.3 }}
                    >
                      <Link 
                        to={section.buttonLink || "#"} 
                        className={`inline-flex items-center justify-center rounded-full font-bold transition-all px-8 py-3.5 shadow-md hover:shadow-lg ${
                          isHero 
                            ? 'bg-[#25D366] text-white hover:bg-[#20bd5a]' 
                            : 'bg-white text-slate-900 border border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {section.buttonText}
                      </Link>
                    </motion.div>
                  )}
                </div>

                {/* Visual Content */}
                <div className="flex-1 w-full flex justify-center lg:justify-center relative">
                  <RichFeatureMockup 
                    slug={feature.slug} 
                    visualType={section.visualType} 
                    sectionId={section.id} 
                  />
                </div>

              </div>
            </div>
          </section>
        );
      })}

      {/* FAQ Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">Need more help?</h2>
          <div className="space-y-4">
            {feature.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="border-b border-slate-200 pb-4">
                  <button 
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between py-4 text-left hover:text-brand-blue transition-colors group"
                  >
                    <span className="font-bold text-lg text-slate-900 group-hover:text-brand-blue">{faq.question}</span>
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0 ml-4 group-hover:bg-blue-50">
                      {isOpen ? <Minus size={16} className="text-slate-600 group-hover:text-brand-blue" /> : <Plus size={16} className="text-slate-600 group-hover:text-brand-blue" />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="text-slate-600 leading-relaxed pb-4 pr-12">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <div className="mt-12 text-center">
            <Link to="/faq" className="inline-flex items-center gap-2 font-bold text-brand-blue hover:text-blue-700 transition-colors">
              Visit full Help Center <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Discover More Features */}
      <section className="py-24 bg-[#E8F8E8] rounded-t-[40px] mt-12">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">Discover more features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.values(featuresData)
              .filter(f => f.slug !== feature.slug)
              .slice(0, 3)
              .map((f, index) => (
                <Link key={index} to={`/features/${f.slug}`} className="block group">
                  <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 h-full flex flex-col">
                    <div className="h-48 bg-slate-100 w-full relative overflow-hidden">
                      <MiniMockup slug={f.slug} />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-bold text-xl text-slate-900 mb-2 group-hover:text-brand-blue transition-colors">{f.title}</h3>
                      <p className="text-sm text-slate-600 mb-4 line-clamp-2">{f.sections[0].description}</p>
                      <div className="mt-auto flex items-center text-brand-blue font-bold text-sm">
                        Explore <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const MiniMockup = ({ slug }: { slug: string }) => {
  if (slug === 'instant-translation') {
    return (
      <div className="w-full h-full bg-slate-50 flex flex-col items-center justify-center p-4 gap-3 relative group-hover:scale-105 transition-transform duration-700">
        <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm w-[85%] self-start border border-slate-100">
           <div className="h-2 w-24 bg-slate-200 rounded mb-2"></div>
           <div className="h-2.5 w-16 bg-brand-green/40 rounded"></div>
        </div>
        <div className="bg-brand-green p-3 rounded-2xl rounded-br-none shadow-sm w-[85%] self-end">
           <div className="h-2.5 w-20 bg-white rounded mb-2"></div>
           <div className="h-2 w-12 bg-white/60 rounded"></div>
        </div>
      </div>
    );
  }
  if (slug === 'voice-video-calls') {
    return (
      <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center p-4 relative overflow-hidden group-hover:scale-105 transition-transform duration-700">
         <div className="w-16 h-16 rounded-full bg-slate-700 border-2 border-slate-600 mb-4 z-10 flex items-center justify-center overflow-hidden">
           <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=150&q=80" className="w-full h-full object-cover opacity-60" alt="avatar" />
         </div>
         <div className="flex gap-4 z-10">
           <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
             <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-4 h-4"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>
           </div>
           <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center shadow-lg shadow-red-500/20">
             <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-4 h-4 rotate-[135deg]"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
           </div>
         </div>
      </div>
    );
  }
  if (slug === 'rich-messaging') {
    return (
      <div className="w-full h-full bg-slate-50 flex flex-col p-4 gap-3 relative group-hover:scale-105 transition-transform duration-700">
        <div className="bg-white p-2 rounded-2xl rounded-bl-none shadow-sm w-3/4 self-start border border-slate-100">
           <div className="w-full h-20 bg-brand-blue/10 rounded-lg mb-2 flex items-center justify-center overflow-hidden">
             <img loading="lazy" decoding="async" src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=300&q=80" className="w-full h-full object-cover" alt="img" />
           </div>
           <div className="h-1.5 w-16 bg-slate-200 rounded"></div>
        </div>
        <div className="bg-brand-green p-3 rounded-2xl rounded-br-none shadow-sm w-2/3 self-end flex items-center gap-2">
           <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
             <div className="w-0 h-0 border-t-4 border-t-transparent border-l-6 border-l-brand-green border-b-4 border-b-transparent ml-1"></div>
           </div>
           <div className="flex-1 flex items-center gap-1">
             <div className="w-1 h-3 bg-white/50 rounded-full"></div>
             <div className="w-1 h-5 bg-white/80 rounded-full"></div>
             <div className="w-1 h-4 bg-white/50 rounded-full"></div>
             <div className="w-1 h-2 bg-white/30 rounded-full"></div>
             <div className="w-1 h-4 bg-white/50 rounded-full"></div>
           </div>
        </div>
      </div>
    );
  }
  if (slug === 'groups-channels') {
    return (
      <div className="w-full h-full bg-slate-50 flex flex-col p-0 group-hover:scale-105 transition-transform duration-700">
        <div className="h-12 bg-white border-b border-slate-200 flex items-center px-4 gap-2">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-brand-blue border-2 border-white z-20"></div>
            <div className="w-6 h-6 rounded-full bg-brand-green border-2 border-white z-10"></div>
            <div className="w-6 h-6 rounded-full bg-brand-yellow border-2 border-white z-0"></div>
          </div>
          <div className="h-2 w-20 bg-slate-200 rounded"></div>
        </div>
        <div className="flex-1 p-4 flex flex-col gap-3">
          <div className="bg-white p-3 rounded-xl rounded-bl-none shadow-sm w-3/4 self-start">
             <div className="h-1.5 w-10 bg-brand-blue rounded mb-2"></div>
             <div className="h-2 w-full bg-slate-200 rounded"></div>
          </div>
          <div className="bg-brand-green p-3 rounded-xl rounded-br-none shadow-sm w-2/3 self-end">
             <div className="h-2 w-full bg-white/80 rounded"></div>
          </div>
        </div>
      </div>
    );
  }
  if (slug === 'live-location') {
    return (
      <div className="w-full h-full bg-blue-50 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-700">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-20"></div>
        <div className="relative flex flex-col items-center animate-bounce">
          <div className="w-12 h-12 rounded-full bg-brand-blue border-4 border-white shadow-lg flex items-center justify-center overflow-hidden">
             <div className="w-4 h-4 rounded-full bg-white"></div>
          </div>
          <div className="w-1 h-3 bg-brand-blue mt-0.5"></div>
          <div className="w-4 h-1 bg-black/20 rounded-full blur-[2px] mt-1"></div>
        </div>
      </div>
    );
  }
  if (slug === 'polls-reactions') {
    return (
      <div className="w-full h-full bg-slate-50 flex flex-col justify-center p-4 gap-2 group-hover:scale-105 transition-transform duration-700">
        <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm w-full border border-slate-100 relative">
           <div className="h-2 w-32 bg-slate-300 rounded mb-4"></div>
           <div className="space-y-3">
             <div className="w-full h-6 bg-slate-50 rounded-md relative overflow-hidden flex items-center border border-slate-100">
               <div className="absolute top-0 left-0 h-full w-[70%] bg-brand-green/20"></div>
               <div className="relative z-10 h-1.5 w-12 bg-slate-400 rounded ml-2"></div>
             </div>
             <div className="w-full h-6 bg-slate-50 rounded-md relative overflow-hidden flex items-center border border-slate-100">
               <div className="absolute top-0 left-0 h-full w-[30%] bg-brand-blue/20"></div>
               <div className="relative z-10 h-1.5 w-10 bg-slate-400 rounded ml-2"></div>
             </div>
           </div>
           
           <div className="absolute -bottom-3 right-4 bg-white rounded-full shadow-md px-2 py-1 border border-slate-100 text-xs flex gap-1 z-10">
             ❤️ 👍
           </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300 font-bold">
      {slug}
    </div>
  );
};

// Replace FeatureDetailPage bottom export with updated component code:
export default FeatureDetailPage;
