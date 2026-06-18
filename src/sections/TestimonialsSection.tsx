import React from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import ScrollReveal from '../components/ui/ScrollReveal';

const TestimonialsSection = () => {
  const testimonials = [
    {
      initials: 'RK', bg: 'bg-brand-blue',
      name: 'Rajesh Kumar', loc: 'Mumbai, India',
      quote: "Finally an app where I can chat with my Tamil-speaking colleagues in Hindi! The translation is instant and accurate."
    },
    {
      initials: 'PA', bg: 'bg-brand-green',
      name: 'Priya Anand', loc: 'Chennai, India',
      quote: "I use Indoochat to stay in touch with family across 5 states. Everyone reads messages in their own language. Magic!"
    },
    {
      initials: 'MS', bg: 'bg-brand-yellow',
      name: 'Mohammed Shaikh', loc: 'Dubai, UAE',
      quote: "The video call quality is better than WhatsApp. And calling back to India is completely free!"
    },
    {
      initials: 'ST', bg: 'bg-brand-red',
      name: 'Sunita Thakur', loc: 'Delhi, India',
      quote: "I love that I can share live location with my children. The privacy settings give me full control too."
    },
    {
      initials: 'AK', bg: 'bg-brand-blue',
      name: 'Arjun Kapoor', loc: 'Bangalore, India',
      quote: "Switched from WhatsApp 6 months ago. The multilingual groups feature alone is worth it for my team."
    },
    {
      initials: 'NP', bg: 'bg-brand-green',
      name: 'Neha Patel', loc: 'Gujarat, India',
      quote: "My Gujarati parents can finally chat with my in-laws who speak only Punjabi. Indoochat bridged us!"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <SectionHeading
          title="Loved by Millions"
          subtitle="What our users say about Indoochat"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} direction="up" delay={i * 0.1}>
              <div className="bg-white border border-[#E8EAED] rounded-[16px] p-6 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                <div className="flex text-brand-yellow mb-4 text-lg">
                  {'★★★★★'}
                </div>
                <p className="text-text-primary font-medium leading-relaxed mb-6 flex-grow">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${t.bg}`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-text-primary">{t.name}</div>
                    <div className="text-xs text-text-body">{t.loc}</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
