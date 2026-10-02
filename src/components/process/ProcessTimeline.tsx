import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import type { ProcessStep } from '../../types/content';
import { Reveal } from '../ui/Reveal';

type ProcessTimelineProps = {steps: ProcessStep[];};

/** Vertical timeline whose gold line fills as the user scrolls through it. */
export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="relative">
      <span className="absolute left-[19px] top-2 bottom-2 w-px bg-charcoal/15" aria-hidden="true" />
      <motion.span
        className="absolute left-[19px] top-2 bottom-2 w-px origin-top bg-gold"
        style={{ scaleY: reduce ? 1 : scaleY }}
        aria-hidden="true" />
      
      {steps.map((step, i) =>
      <Reveal as="li" key={step.title} className="relative grid grid-cols-[40px_1fr] gap-6 pb-10 last:pb-0">
          <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-ivory font-serif text-lg text-forest">
            {i + 1}
          </span>
          <div className="pt-1.5 md:grid md:grid-cols-[minmax(0,280px)_1fr] md:gap-10">
            <h3 className="font-serif text-2xl md:text-[1.7rem] text-forest leading-tight">{step.title}</h3>
            <p className="mt-2 md:mt-1.5 text-charcoal/70 leading-relaxed">{step.description}</p>
          </div>
        </Reveal>
      )}
    </ol>);

}