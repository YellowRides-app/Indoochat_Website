import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';

const PartnersPage = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <ScrollReveal direction="up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-blue-200 text-brand-blue bg-blue-50 font-semibold text-sm mb-6">
            Collaborations
          </span>
          <h1 className="font-heading font-extrabold text-[48px] text-text-primary leading-tight mb-8">
            Our <span className="text-gradient-brand">Partners</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <div className="prose prose-lg text-text-body leading-relaxed space-y-6">
            <p>
              Indoochat is proud to collaborate with global academic, research, and corporate institutions to advance
              real-time translation, localized dialect modeling, and privacy standards.
            </p>

            <h2 className="font-heading font-bold text-2xl text-text-primary mt-10 mb-4">
              Academic & NLP Research partners
            </h2>
            <p>
              We collaborate with premier engineering colleges and linguistic departments across India and international
              research groups to gather training data and refine translation frameworks for underrepresented dialects.
            </p>

            <h2 className="font-heading font-bold text-2xl text-text-primary mt-10 mb-4">
              Network & Telecom Providers
            </h2>
            <p>
              By partnering with global network providers, we establish regional media relay servers which guarantee
              under-100ms connection latency for real-time video calls and high-bandwidth image relays.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default PartnersPage;
