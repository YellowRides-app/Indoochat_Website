import React from 'react';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import ScrollReveal from '../components/ui/ScrollReveal';

const StatsSection = () => {
  const stats = [
    { value: 90, suffix: '+', label: 'Indian', sublabel: 'Languages' },
    { value: 500, suffix: '+', label: 'International', sublabel: 'Languages' },
    { value: 10, suffix: 'M+', label: 'Active', sublabel: 'Users' },
    { value: 4.9, suffix: '★', label: 'App Store', sublabel: 'Rating' },
  ];

  return (
    <section className="bg-brand-green py-16">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/20">
          {stats.map((stat, index) => (
            <ScrollReveal 
              key={index} 
              direction="up" 
              delay={index * 0.1}
              className="text-center px-4"
            >
              <div className="font-heading font-extrabold text-4xl md:text-5xl lg:text-[56px] text-white mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white/90 font-medium text-sm md:text-base uppercase tracking-wide">
                {stat.label}
              </div>
              <div className="text-white/70 text-sm">
                {stat.sublabel}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
