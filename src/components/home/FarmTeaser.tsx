import React from 'react';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/ButtonLink';
import { images } from '../../data/images';
import { farmJourney } from '../../data/content';

export function FarmTeaser() {
  return (
    <section className="relative bg-ivory" aria-labelledby="farm-teaser-heading">
      <div className="relative h-[520px] md:h-[640px] lg:h-[720px] overflow-hidden">
        <img
          src={images.farm}
          alt="Rows of medicinal herb crops on a farm at golden hour"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover" />
        
      </div>
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
        <Reveal className="relative -mt-40 md:-mt-56 bg-ivory p-8 md:p-14 lg:max-w-3xl">
          <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            From Farm to Formula
          </p>
          <h2 id="farm-teaser-heading" className="font-serif text-[2.4rem] leading-[1.05] md:text-[3.4rem] font-medium text-forest">
            We believe the story of wellness begins at the source.
          </h2>
          <p className="mt-6 text-[16px] leading-relaxed text-charcoal/75 max-w-xl">
            A botanical product begins long before it reaches a capsule or bottle.
          </p>
          <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal/60">
            {farmJourney.map((s, i) =>
            <React.Fragment key={s.title}>
                <span className={i === 0 || i === farmJourney.length - 1 ? 'text-forest' : ''}>{s.title}</span>
                {i < farmJourney.length - 1 && <span className="text-gold" aria-hidden="true">→</span>}
              </React.Fragment>
            )}
          </p>
          <div className="mt-10">
            <ButtonLink to="/farm-to-formula" arrow>
              Follow the Journey
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>);

}