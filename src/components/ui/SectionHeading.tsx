import React from 'react';
import ScrollReveal from './ScrollReveal';
import clsx from 'clsx';

interface SectionHeadingProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  badge?: React.ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ 
  title, 
  subtitle, 
  badge, 
  align = 'center',
  light = false
}) => {
  return (
    <ScrollReveal direction="up" className={clsx("mb-12", align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-xl')}>
      {badge && (
        <div className="inline-block mb-4 px-3 py-1 bg-blue-50 border border-blue-100 text-brand-blue text-sm font-semibold rounded-full uppercase tracking-wider">
          {badge}
        </div>
      )}
      <h2 className={clsx(
        "font-heading font-bold text-3xl md:text-4xl lg:text-[48px] leading-tight mb-4",
        light ? "text-white" : "text-text-primary"
      )}>
        {title}
      </h2>
      {subtitle && (
        <p className={clsx(
          "text-lg",
          light ? "text-white/80" : "text-text-body"
        )}>
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
};

export default SectionHeading;
