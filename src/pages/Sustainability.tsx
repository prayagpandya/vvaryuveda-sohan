import React from 'react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/ButtonLink';
import { sustainabilityAreas } from '../data/content';
import { images } from '../data/images';
import { useSEO } from '../hooks/useSEO';

export function Sustainability() {
  useSEO({
    title: 'From Plants to Planet — Sustainability',
    description:
    'Our relationship with plants should go beyond extracting their benefits. Responsible sourcing, agricultural sustainability, farmer communities, resource efficiency, packaging, waste reduction and biodiversity.',
    path: '/sustainability',
    image: images.soil
  });

  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title="From Plants to Planet"
        crumbs={[{ label: 'Sustainability' }]}
        image={images.soil}
        imageAlt="Cupped hands holding rich soil with a young seedling"
        intro={
        <>
            <p className="font-serif text-2xl md:text-3xl italic text-gold-deep">Our relationship with plants should go beyond extracting their benefits.</p>
            <p className="mt-5">We believe responsible wellness should also consider:</p>
          </>
        } />
      

      <section className="bg-ivory pb-24 md:pb-32" aria-label="Sustainability considerations">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <ol className="border-t border-charcoal/10">
            {sustainabilityAreas.map((a, i) =>
            <Reveal as="li" key={a.title} className="grid gap-3 border-b border-charcoal/10 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                <span className="font-serif text-lg text-gold-deep md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="font-serif text-3xl md:text-[2.4rem] leading-tight text-forest md:col-span-5">{a.title}</h2>
                <p className="text-[16px] leading-relaxed text-charcoal/70 md:col-span-6">{a.description}</p>
              </Reveal>
            )}
          </ol>
        </div>
      </section>

      <section className="bg-ivory" aria-hidden="true">
        <div className="grid grid-cols-2 md:grid-cols-3">
          <img src={images.harvest} alt="" loading="lazy" className="aspect-square w-full object-cover" />
          <img src={images.farm} alt="" loading="lazy" className="aspect-square w-full object-cover" />
          <img src={images.neem} alt="" loading="lazy" className="hidden aspect-square w-full object-cover md:block" />
        </div>
      </section>

      <section className="bg-forest py-20 text-ivory" aria-labelledby="sus-cta">
        <Reveal className="mx-auto flex max-w-site flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8 lg:px-12">
          <h2 id="sus-cta" className="font-serif text-4xl md:text-5xl leading-[1.05] max-w-2xl">
            We believe the story of wellness begins at the source.
          </h2>
          <ButtonLink to="/farm-to-formula" variant="light" arrow>
            From Farm to Formula
          </ButtonLink>
        </Reveal>
      </section>
    </>);

}