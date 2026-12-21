import React from 'react';
import clsx from 'clsx';

interface ScrollRevealProps {
  children: React.ReactNode;
  // Kept so existing call sites compile; the fade-in on scroll was removed because
  // on iPhone it left whole sections blank until the animation caught up.
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  className?: string;
  width?: 'fit-content' | '100%';
  staggerChildren?: boolean;
  immediate?: boolean;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ children, className = '', width = '100%' }) => (
  <div className={clsx(className)} style={{ width: width === '100%' ? '100%' : 'fit-content' }}>
    {children}
  </div>
);

export default ScrollReveal;
