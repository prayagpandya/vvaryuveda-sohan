import React from 'react';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { pillars } from '../../data/content';

type PhilosophyPillarsProps = {showIntro?: boolean;};

export function PhilosophyPillars({ showIntro = true }: PhilosophyPillarsProps) {
  return (
    <section id="philosophy" className="bg-beige/60 py-24 md:py-32 scroll-mt-20" aria-labelledby="philosophy-heading">
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeader eyebrow="Our Brand Philosophy" title={<span id="philosophy-heading">Rooted in Tradition. Guided by Responsibility.</span>} />
          </div>
          {showIntro &&
          <Reveal className="lg:col-span-5 space-y-4 text-[16px] leading-relaxed text-charcoal/75">
              <p>Ayurveda represents one of India's longstanding systems of traditional knowledge.</p>
              <p>
                At Vrukshya Vaidya Ayurveda, we aim to preserve the spirit of this knowledge while presenting it through products suitable for
                modern consumers.
              </p>
              <p>
                Our formulations are developed around carefully selected ingredients and appropriate product categories, with attention to
                applicable quality and regulatory requirements.
              </p>
            </Reveal>
          }
        </div>

        <p className="mt-16 text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">Our philosophy has four pillars</p>
        <ul className="mt-6 grid border-t border-forest/20 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) =>
          <Reveal
            as="li"
            key={p.title}
            delay={i * 0.05}
            className={`flex flex-col border-b border-forest/20 py-10 sm:px-8 lg:border-b-0 lg:px-8 ${i % 2 === 1 ? 'sm:border-l' : 'sm:pl-0'} ${
            i > 0 ? 'lg:border-l' : 'lg:pl-0'}`
            }>
            
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              <h3 className="mt-8 font-serif text-[2.6rem] leading-none text-forest">{p.title}</h3>
              <p className="mt-5 text-[15px] leading-relaxed text-charcoal/75 max-w-[17rem]">{p.text}</p>
            </Reveal>
          )}
        </ul>
      </div>
    </section>);

}