import React from 'react';
import { Reveal } from './Reveal';

type SectionHeaderProps = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  className?: string;
  as?: 'h1' | 'h2';
};

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  className = '',
  as = 'h2'
}: SectionHeaderProps) {
  const Heading = as;
  const centered = align === 'center';
  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow &&
      <p
        className={`mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] ${
        centered ? 'justify-center' : ''} ${
        tone === 'light' ? 'text-gold-soft' : 'text-gold-deep'}`}>
        
          <span className={`h-px w-8 ${tone === 'light' ? 'bg-gold-soft' : 'bg-gold'}`} aria-hidden="true" />
          {eyebrow}
        </p>
      }
      <Heading
        className={`font-serif text-[2.4rem] leading-[1.05] md:text-5xl lg:text-[3.5rem] font-medium tracking-[-0.01em] ${
        tone === 'light' ? 'text-ivory' : 'text-forest'}`
        }>
        
        {title}
      </Heading>
      {intro &&
      <div
        className={`mt-6 text-base md:text-lg leading-relaxed ${tone === 'light' ? 'text-ivory/80' : 'text-charcoal/75'} ${
        centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`
        }>
        
          {intro}
        </div>
      }
    </Reveal>);

}