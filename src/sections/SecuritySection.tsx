import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';
import { Lock, ShieldCheck, Code2 } from 'lucide-react';

const SecuritySection = () => {
  const cards = [
    {
      icon: <Lock size={28} className="text-brand-blue" />,
      title: "End-to-End Encrypted",
      body: "Every chat uses Signal Protocol end-to-end encryption. Calls are encrypted on the way to our call servers. Translation stays on your phone unless you turn on Smart Mode.",
      badge: "Signal Protocol ✓"
    },
    {
      icon: <ShieldCheck size={28} className="text-brand-green" />,
      title: "We Never Sell Your Data",
      body: "Indoochat is funded by users, not advertisers. Your conversations stay private forever.",
      badge: "Zero Ad Tracking ✓"
    },
    {
      icon: <Code2 size={28} className="text-brand-red" />,
      title: "Transparent Security",
      body: "Our encryption implementation is open for independent security researchers to audit.",
      badge: "Auditable ✓"
    }
  ];

  return (
    <section id="security" className="py-24 bg-[#F0F4FF]">
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeading
          title="Your Privacy is Our Priority"
          subtitle="Bank-grade security for every message, call, and file"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {cards.map((card, i) => (
            <ScrollReveal key={i} direction="up" delay={i * 0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-blue-50 h-full flex flex-col relative overflow-hidden group hover:shadow-md transition-shadow">
                {/* Decorative background shape */}
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                  {card.icon}
                </div>

                <h3 className="font-heading font-bold text-xl text-text-primary mb-3 relative z-10">
                  {card.title}
                </h3>

                <p className="text-text-body leading-relaxed mb-8 flex-grow relative z-10">
                  {card.body}
                </p>

                <div className="mt-auto relative z-10">
                  <span className="inline-flex items-center text-sm font-semibold text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                    {card.badge}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
