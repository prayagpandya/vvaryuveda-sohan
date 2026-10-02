import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { positioningJourney } from '../../data/content';

export function PositioningJourney() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-forest py-24 md:py-32 text-ivory" aria-labelledby="positioning-heading">
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeader
              tone="light"
              eyebrow="Our Unique Positioning"
              title={<span id="positioning-heading">Not Just Herbal. Not Just Modern. A Thoughtful Combination of Both.</span>} />
            
          </div>
          <Reveal className="lg:col-span-4 space-y-4 text-ivory/75 leading-relaxed">
            <p>
              There is a growing demand for products that feel natural while meeting modern expectations around quality, convenience and
              transparency.
            </p>
            <p className="text-ivory">Vrukshya Vaidya Ayurveda sits at this intersection.</p>
          </Reveal>
        </div>

        <div className="relative mt-20">
          {/* Desktop connector line */}
          <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-ivory/15 lg:block" aria-hidden="true" />
          <motion.div
            className="absolute left-0 right-0 top-[27px] hidden h-px origin-left bg-gold lg:block"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            aria-hidden="true" />
          
          {/* Mobile connector line */}
          <div className="absolute left-[27px] top-0 bottom-0 w-px bg-ivory/15 lg:hidden" aria-hidden="true" />

          <ol className="relative grid gap-10 lg:grid-cols-6 lg:gap-6">
            {positioningJourney.map((step, i) =>
            <Reveal as="li" key={step.title} delay={0.12 + i * 0.12} className="grid grid-cols-[56px_1fr] gap-5 lg:block">
                <span
                className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border font-serif text-xl ${
                i === positioningJourney.length - 1 ? 'border-gold bg-gold text-forest-900' : 'border-gold/60 bg-forest text-gold-soft'}`
                }>
                
                  {i + 1}
                </span>
                <div className="lg:mt-8">
                  <h3 className="font-serif text-[1.75rem] leading-[1.1] text-ivory">{step.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ivory/65 lg:pr-4">{step.description}</p>
                </div>
              </Reveal>
            )}
          </ol>
        </div>

        <Reveal className="mt-20 border-t border-ivory/15 pt-10 flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
          <p className="font-serif text-3xl md:text-4xl italic text-gold-soft">Rooted in Wisdom. Growing With Science.</p>
          <p className="text-[13px] uppercase tracking-[0.2em] text-ivory/60">This is the core story of the brand.</p>
        </Reveal>
      </div>
    </section>);

}