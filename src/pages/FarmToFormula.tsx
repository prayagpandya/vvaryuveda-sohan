import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/ButtonLink';
import { PlaceholderTag } from '../components/ui/PlaceholderTag';
import { farmJourney } from '../data/content';
import { images } from '../data/images';
import { siteConfig } from '../data/siteConfig';
import { useSEO } from '../hooks/useSEO';

export function FarmToFormula() {
  useSEO({
    title: 'From Farm to Formula — The Story of Wellness Begins at the Source',
    description:
    'A botanical product begins long before it reaches a capsule or bottle. Follow the journey from soil and seed to cultivation, harvest, processing, formulation, testing and the finished product.',
    path: '/farm-to-formula',
    image: images.farm
  });

  return (
    <>
      {/* Immersive hero */}
      <section className="relative h-[100svh] min-h-[620px] overflow-hidden bg-forest-900" aria-labelledby="farm-heading">
        <img src={images.farm} alt="Medicinal herb crops growing in rows at golden hour" className="absolute inset-0 h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-forest-900/45" aria-hidden="true" />
        <div className="relative mx-auto flex h-full max-w-site flex-col justify-end px-5 pb-16 md:px-8 md:pb-24 lg:px-12">
          <Reveal className="max-w-4xl">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-soft">
              <span className="h-px w-8 bg-gold-soft" aria-hidden="true" />
              Our Signature Story
            </p>
            <h1 id="farm-heading" className="font-serif text-[3.2rem] leading-[0.98] md:text-7xl lg:text-[6.5rem] font-medium text-ivory">
              From Farm to Formula
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85">A botanical product begins long before it reaches a capsule or bottle.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32" aria-label="Brand statement">
        <Reveal className="mx-auto max-w-5xl px-5 text-center md:px-8">
          <p className="font-serif text-[2.4rem] leading-[1.1] md:text-6xl italic text-forest">“We believe the story of wellness begins at the source.”</p>
          {!siteConfig.parentCompany.confirmed &&
          <p className="mt-8 flex flex-wrap items-center justify-center gap-2 text-[13px] text-charcoal/60">
              Connected with the {siteConfig.parentCompany.name} agriculture ecosystem
              <PlaceholderTag label="To confirm" />
            </p>
          }
        </Reveal>
      </section>

      {/* Journey */}
      <section className="bg-ivory pb-24 md:pb-32" aria-labelledby="journey-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <h2 id="journey-heading" className="sr-only">
            The farm to formula journey
          </h2>
          <ol className="relative">
            <span className="absolute left-[19px] top-0 bottom-0 w-px bg-gold/40 md:left-1/2" aria-hidden="true" />
            {farmJourney.map((step, i) => {
              const img = images[step.imageKey as keyof typeof images];
              const left = i % 2 === 0;
              return (
                <li key={step.title} className="relative grid grid-cols-[40px_1fr] gap-6 pb-16 md:grid-cols-2 md:gap-16 md:pb-24 last:pb-0">
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-ivory font-serif text-lg text-forest md:absolute md:left-1/2 md:top-6 md:-translate-x-1/2">
                    {i + 1}
                  </span>
                  <Reveal className={`${left ? 'md:order-1 md:pr-10' : 'md:order-2 md:pl-10'}`}>
                    {i !== 1 && i !== 7 &&
                    <div className="overflow-hidden rounded-sm mb-6 md:mb-0">
                        <img src={img} alt="" loading="lazy" className={`w-full object-cover transition-transform duration-300 ease-premium hover:scale-[1.03] ${i % 3 === 0 ? 'aspect-[4/3]' : 'aspect-[16/10]'}`} />
                      </div>
                    }
                  </Reveal>
                  <Reveal className={`col-start-2 md:col-start-auto md:flex md:flex-col md:justify-center ${left ? 'md:order-2 md:pl-10' : 'md:order-1 md:pr-10 md:text-right md:items-end'}`}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">Stage {i + 1}</p>
                    <h3 className="mt-3 font-serif text-4xl md:text-5xl leading-none text-forest">{step.title}</h3>
                    <p className="mt-4 max-w-md text-[16px] leading-relaxed text-charcoal/70">{step.description}</p>
                  </Reveal>
                </li>);

            })}
          </ol>
        </div>
      </section>

      <section className="bg-forest py-24 md:py-32 text-ivory" aria-labelledby="farm-cta">
        <div className="mx-auto grid max-w-site gap-12 px-5 md:px-8 lg:grid-cols-2 lg:items-center lg:px-12">
          <Reveal>
            <h2 id="farm-cta" className="font-serif text-4xl md:text-5xl leading-[1.05]">From Plants to Planet</h2>
            <p className="mt-6 max-w-lg text-ivory/75 leading-relaxed">
              Our relationship with plants should go beyond extracting their benefits. Explore how responsible wellness considers sourcing,
              farmer communities and biodiversity.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/sustainability" variant="light" arrow>
                Sustainability
              </ButtonLink>
              <ButtonLink to="/quality" variant="outline-light">
                Quality Approach
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.05} className="grid grid-cols-2 gap-4">
            <img src={images.harvest} alt="Hands harvesting tulsi into a woven basket" loading="lazy" className="aspect-[3/4] w-full rounded-sm object-cover" />
            <img src={images.soil} alt="Hands holding soil with a seedling" loading="lazy" className="mt-10 aspect-[3/4] w-full rounded-sm object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-16" aria-label="Related">
        <p className="text-center text-[14px] text-charcoal/65">
          Curious about the botanicals themselves?{' '}
          <Link to="/ingredients" className="font-semibold text-forest underline decoration-gold underline-offset-4">
            Know your ingredients
          </Link>
        </p>
      </section>
    </>);

}