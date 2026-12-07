import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';
import { Globe, Languages } from 'lucide-react';

const TranslationSection = () => {
  return (
    <section className="min-h-[100dvh] flex flex-col justify-center py-16 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 -z-10"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-100/40 rounded-full blur-3xl -translate-y-1/2 -z-10"></div>

      <div className="container mx-auto px-6 max-w-7xl">
        <ScrollReveal direction="up" delay={0.1}>
          <div className="text-center max-w-4xl mx-auto mb-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#1565c0] mb-4 tracking-tight leading-tight">
              GET TRANSLATED MESSAGES<br />
              <span>
                In 400+ languages globally
              </span>
            </h2>
            <p className="text-base md:text-lg text-blue-800/80 max-w-2xl mx-auto font-medium">
              Break language barriers instantly. <span className="notranslate">Indoochat</span> seamlessly translates your messages so you can connect with anyone, anywhere in the world.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Domestic Card */}
          <ScrollReveal direction="up" delay={0.2}>
            <div className="bg-white rounded-[24px] p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-blue-50 hover:shadow-[0_20px_40px_rgba(26,115,232,0.12)] hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-full -z-10 opacity-50 group-hover:opacity-100 transition-opacity"></div>

              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <Languages size={24} />
              </div>

              <h3 className="text-2xl font-bold text-blue-900 mb-3">Domestic Languages</h3>
              <p className="text-blue-800/70 text-base mb-6 leading-relaxed font-medium">
                Connect deeply with people across India. Chat seamlessly across the country's diverse linguistic landscape without missing a beat.
              </p>

              <div className="inline-flex items-center gap-2 bg-blue-50/80 text-blue-700 px-4 py-2 rounded-full font-bold text-base border border-blue-100">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></div>
                Translate in all 22 Indian Languages
              </div>
            </div>
          </ScrollReveal>

          {/* International Card */}
          <ScrollReveal direction="up" delay={0.3}>
            <div className="bg-white rounded-[24px] p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-blue-50 hover:shadow-[0_20px_40px_rgba(26,115,232,0.12)] hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-full -z-10 opacity-50 group-hover:opacity-100 transition-opacity"></div>

              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <Globe size={24} />
              </div>

              <h3 className="text-2xl font-bold text-blue-900 mb-3">International Languages</h3>
              <p className="text-blue-800/70 text-base mb-6 leading-relaxed font-medium">
                Communicate globally without ever leaving your native tongue. Whether for business or friendship, the world is now open to you.
              </p>

              <div className="inline-flex items-center gap-2 bg-blue-50/80 text-blue-700 px-4 py-2 rounded-full font-bold text-base border border-blue-100">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></div>
                Translate in 400+ Languages
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default TranslationSection;
