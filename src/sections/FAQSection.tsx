import React, { useState } from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';
import { ChevronDown } from 'lucide-react';

const FAQSection = () => {
  const faqs = [
    {
      q: <>Is <span className="notranslate">Indoochat</span> really free?</>,
      a: <>Yes, <span className="notranslate">Indoochat</span> is completely free for individual users. Send unlimited messages, make unlimited voice and video calls, and share unlimited media at no cost. We are funded by business accounts, not ads.</>
    },
    {
      q: "How accurate is the translation?",
      a: <><span className="notranslate">Indoochat</span> uses a combination of Google Translate, GPT-4 for Hinglish and slang, and our own NLLB-200 model for rare Indian languages. For common languages like Hindi-English, accuracy exceeds 95%.</>
    },
    {
      q: "Is my data safe and private?",
      a: "Yes. All messages and calls are end-to-end encrypted using Signal Protocol — the same technology used by Signal messenger. Even our servers cannot read your messages. We never sell data to advertisers."
    },
    {
      q: "Which languages are supported?",
      a: <><span className="notranslate">Indoochat</span> supports 90+ Indian languages including all 22 scheduled languages plus dozens of regional dialects. We also support 500+ international languages for global coverage.</>
    },
    {
      q: <>Can I use <span className="notranslate">Indoochat</span> on multiple devices?</>,
      a: <>Yes. You can use <span className="notranslate">Indoochat</span> on up to 4 linked devices simultaneously — your phone, tablet, web browser, and desktop. All messages sync instantly.</>
    },
    {
      q: "Does it work without internet?",
      a: "Core translation for major Indian languages works offline. Messaging requires internet, but messages are queued and delivered automatically when you reconnect."
    },
    {
      q: <>How is <span className="notranslate">Indoochat</span> different from WhatsApp?</>,
      a: <><span className="notranslate">Indoochat</span>'s unique differentiator is built-in multilingual translation — no other major chat app offers instant in-chat translation. We also offer 90+ Indian language support, making it the most India-focused chat platform.</>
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
