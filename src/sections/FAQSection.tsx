import React, { useState } from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';
import { ChevronDown } from 'lucide-react';

const FAQSection = () => {
  // Keep every answer true to the app and backend (see the in-app FAQ in
  // IndooChat/lib/l10n/app_en.arb, keys faq_* and help_*).
  const faqs = [
    {
      q: <>Is <span className="notranslate">IndooChat</span> free?</>,
      a: <>Yes. Messaging, voice and video calls, and translation on your phone are free. Online translation has a fair daily limit. We don't show ads.</>
    },
    {
      q: "How does translation work?",
      a: <>You choose. In Private Mode, the default, messages are translated on your phone. In Smart Mode, new messages are translated automatically on our servers, with open models for Indian and rare languages and Google Translate for the rest.</>
    },
    {
      q: "Is my data safe and private?",
      a: <>Chats are end-to-end encrypted with the Signal Protocol, so only you and the people you talk to can read them. Calls are encrypted between your phone and our servers. A message's text goes to our servers and Google Translate only in Smart Mode, or when you approve one message. We don't sell your data.</>
    },
    {
      q: "Which languages are supported?",
      a: <>Translation works across 400+ languages, including all 22 scheduled Indian languages. The app itself is available in 50+ languages.</>
    },
    {
      q: <>Can I use <span className="notranslate">IndooChat</span> on more than one device?</>,
      a: <>One phone per account: signing in on a new phone signs out the old one. On a computer, open <a href="https://web.indoochat.com" className="text-brand-blue underline">web.indoochat.com</a> and scan its QR code from the app to link <span className="notranslate">IndooWeb</span>.</>
    },
    {
      q: "Does it work without internet?",
      a: "Sending and receiving messages needs internet. In Private Mode, translation runs on your phone and works offline once your phone has downloaded the language. Some languages need the internet."
    },
    {
      q: <>How is <span className="notranslate">IndooChat</span> different from other chat apps?</>,
      a: <>Translation is built into every chat: each person writes in their own language and reads in theirs, across 400+ languages. And you decide whether translation stays on your phone.</>
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <SectionHeading title="Frequently Asked Questions" />

        <div className="mt-12 border-t border-gray-100">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={index} direction="up" delay={index * 0.05}>
                <div className="border-b border-gray-100">
                  <button
                    className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span className={`text-[16px] font-semibold pr-8 ${isOpen ? 'text-brand-blue' : 'text-text-primary'}`}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-blue' : ''}`}
                      size={20}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}
                  >
                    <p className="text-[14px] text-text-body leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
