import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';

const RoadmapPage = () => {
  const steps = [
    { q: 'Q1 2026', title: 'On-Call Live Voice Translation', status: 'COMPLETED', desc: 'Real-time audio speech translation during active WebRTC voice calls.' },
    { q: 'Q2 2026', title: 'Desktop Applications (Beta)', status: 'IN PROGRESS', desc: 'Native macOS and Windows desktop client support with full sync.' },
    { q: 'Q3 2026', title: 'Multilingual Channels & Broadcasts', status: 'PLANNED', desc: 'Enabling creators to broadcast updates that auto-translate into their audience\'s localized preferences.' },
    { q: 'Q4 2026', title: 'Offline Language Packs Upgrade', status: 'PLANNED', desc: 'Extending on-device translation support for 15+ additional regional dialects.' }
  ];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <ScrollReveal direction="up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-blue-200 text-brand-blue bg-blue-50 font-semibold text-sm mb-6">
            Future Goals
          </span>
          <h1 className="font-heading font-extrabold text-[48px] text-text-primary leading-tight mb-8">
            Product <span className="text-gradient-brand">Roadmap</span>
          </h1>
        </ScrollReveal>

        <div className="mt-12 space-y-8 relative before:absolute before:left-4 md:before:left-1/2 before:inset-y-0 before:w-0.5 before:bg-gray-150">
          {steps.map((step, idx) => (
            <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
              <div className={`relative flex flex-col md:flex-row ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} items-start md:items-center`}>
                
                {/* Timeline node */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-brand-blue rounded-full border-4 border-white -translate-x-1.5 md:-translate-x-2 z-10"></div>
                
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                  <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 shadow-sm">
                    <span className="text-xs font-bold text-brand-blue uppercase">{step.q}</span>
                    <h3 className="font-heading font-bold text-lg text-text-primary mt-1 mb-2">{step.title}</h3>
                    <p className="text-sm text-text-body leading-relaxed mb-4">{step.desc}</p>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${step.status === 'COMPLETED' ? 'bg-green-55 text-brand-green bg-green-50' : 'bg-blue-50 text-brand-blue'}`}>
                      {step.status}
                    </span>
                  </div>
                </div>
                <div className="hidden md:block w-1/2"></div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RoadmapPage;
