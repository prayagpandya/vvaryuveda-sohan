import React from 'react';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/ButtonLink';
import { images } from '../../data/images';
import { privateLabelProcess } from '../../data/content';

export function ManufacturingTeaser() {
  return (
    <section className="bg-beige/60 py-24 md:py-32" aria-labelledby="mfg-teaser-heading">
      <div className="mx-auto grid max-w-site gap-14 px-5 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-20 lg:px-12">
        <Reveal className="lg:col-span-6">
          <div className="grid grid-cols-5 gap-4">
            <img src={images.manufacturing} alt="Herbal capsules on stainless steel encapsulation equipment" loading="lazy" className="col-span-3 aspect-[3/4] w-full rounded-sm object-cover" />
            <div className="col-span-2 flex flex-col gap-4 pt-12">
              <img src={images.lab} alt="Botanical extracts in laboratory glassware" loading="lazy" className="aspect-square w-full rounded-sm object-cover" />
              <img src={images.packaging} alt="Amber glass bottles with blank labels" loading="lazy" className="aspect-[3/4] w-full rounded-sm object-cover" />
            </div>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={0.05}>
          <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            For Businesses
          </p>
          <h2 id="mfg-teaser-heading" className="font-serif text-[2.4rem] leading-[1.05] md:text-5xl font-medium text-forest">
            Ayurvedic &amp; Nutraceutical Manufacturing
          </h2>
          <p className="mt-3 font-serif text-2xl italic text-gold-deep">From Concept to Finished Product</p>
          <p className="mt-6 text-[16px] leading-relaxed text-charcoal/75 max-w-xl">
            Have a wellness idea but don't have manufacturing infrastructure? Our third-party manufacturing model can help businesses move from:
          </p>
          <ol className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
            {privateLabelProcess.map((s, i) =>
            <li key={s} className="flex items-center gap-3">
                <span className="rounded-full border border-forest/25 bg-ivory px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">{s}</span>
                {i < privateLabelProcess.length - 1 && <span className="text-gold" aria-hidden="true">→</span>}
              </li>
            )}
          </ol>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/private-label" arrow>
              Develop Your Product
            </ButtonLink>
            <ButtonLink to="/manufacturing" variant="outline">
              Manufacturing Services
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>);

}