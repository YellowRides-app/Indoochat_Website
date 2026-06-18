import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { CheckCircle2 } from 'lucide-react';

const CallsSection = () => {
  const pills = [
    "HD Voice Quality",
    "4K Video Calls",
    "No Call Charges",
    "International Calls",
    "Group Calls (up to 32)",
    "Screen Sharing"
  ];

  return (
    <section className="py-24 bg-dark-bg text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">

        <ScrollReveal direction="up" className="mb-6">
          <span className="inline-block px-4 py-1.5 rounded-full border border-gray-700 bg-gray-800 text-gray-300 text-sm font-medium">
            📞 Powered by WebRTC
          </span>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-[64px] mb-4">
            Call Anyone, Anywhere <br />
            <span className="text-gradient-brand">For Free</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            HD voice and video calls to any Indoochat user worldwide. No per-minute charges. No international calling fees. Just clear, reliable calls.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3} className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-20">
          {pills.map((pill, i) => (
            <div key={i} className="flex items-center gap-2 bg-gray-800/50 border border-gray-700 px-4 py-2 rounded-full backdrop-blur-sm">
              <CheckCircle2 size={16} className="text-brand-green" />
              <span className="text-sm font-medium text-gray-200">{pill}</span>
            </div>
          ))}
        </ScrollReveal>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { value: 100, prefix: '< ', suffix: 'ms', label: 'Call Latency' },
            { value: 99.9, suffix: '%', label: 'Uptime SLA' },
            { value: 170, suffix: '+', label: 'Countries Supported' }
          ].map((metric, i) => (
            <ScrollReveal key={i} direction="up" delay={0.4 + i * 0.1}>
              <div className="bg-gray-800/40 border border-gray-700/50 rounded-2xl p-8 backdrop-blur-md">
                <div className="font-heading font-bold text-4xl text-white mb-2">
                  <AnimatedCounter value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
                </div>
                <div className="text-gray-400 font-medium">
                  {metric.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CallsSection;
