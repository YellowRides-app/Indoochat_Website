import React from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';

const CookiePolicyPage = () => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <ScrollReveal direction="up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-yellow-200 text-brand-yellow bg-yellow-50 font-semibold text-sm mb-6">
            Cookies
          </span>
          <h1 className="font-heading font-extrabold text-[48px] text-text-primary leading-tight mb-8">
            Cookie <span className="text-gradient-brand">Policy</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <div className="prose prose-lg text-text-body leading-relaxed space-y-6">
            <p>
              Like most websites, we use basic cookie variables to deliver a responsive experience. This document explains 
              what cookies we use and how they help us improve the service.
            </p>
            
            <h2 className="font-heading font-bold text-2xl text-text-primary mt-10 mb-4">
              What is a Cookie?
            </h2>
            <p>
              Cookies are minor text records placed in your browser storage. They allow us to store user settings (such as 
              your language choices) and verify your browser session.
            </p>

            <h2 className="font-heading font-bold text-2xl text-text-primary mt-10 mb-4">
              Types of Cookies We Use
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Essential Cookies:</strong> Required to access session tokens and protect user inputs.</li>
              <li><strong>Preference Cookies:</strong> Remember settings like regional language toggles.</li>
              <li><strong>Analytical Cookies:</strong> Anonymized usage statistics that help us understand page loading speeds. We do NOT use advertisement targeting cookies.</li>
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default CookiePolicyPage;
