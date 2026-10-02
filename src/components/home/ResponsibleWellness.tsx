import React from 'react';
import { CheckIcon, XIcon } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { weAvoid, weFocusOn } from '../../data/content';

export function ResponsibleWellness() {
  return (
    <section className="bg-ivory py-24 md:py-32" aria-labelledby="responsible-heading">
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
        <Reveal className="max-w-4xl">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Responsible Claims
          </p>
          <h2 id="responsible-heading" className="font-serif text-[2.4rem] leading-[1.05] md:text-5xl lg:text-[3.6rem] font-medium text-forest">
            We Believe in Responsible Wellness Communication
          </h2>
          <p className="mt-7 font-serif text-2xl italic text-charcoal/80">We do not believe in exaggerated promises.</p>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-charcoal/75">
            Our products should be communicated according to their applicable category, approved formulation and available evidence.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-sm border border-charcoal/12 p-8 md:p-12">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.2em] text-charcoal/70">We avoid</h3>
            <ul className="mt-6 divide-y divide-charcoal/10">
              {weAvoid.map((item) =>
              <li key={item} className="flex items-center gap-4 py-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-charcoal/25 text-charcoal/55">
                    <XIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-serif text-xl md:text-2xl text-charcoal/55 line-through decoration-charcoal/30 decoration-1">{item}</span>
                </li>
              )}
            </ul>
          </Reveal>
          <Reveal delay={0.06} className="rounded-sm bg-forest p-8 md:p-12 text-ivory">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.2em] text-gold-soft">We focus on</h3>
            <ul className="mt-6 divide-y divide-ivory/12">
              {weFocusOn.map((item) =>
              <li key={item} className="flex items-center gap-4 py-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-forest-900">
                    <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-serif text-xl md:text-2xl text-ivory">{item}</span>
                </li>
              )}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>);

}