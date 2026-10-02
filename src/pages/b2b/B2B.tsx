import React from 'react';
import { PageHero } from '../../components/ui/PageHero';
import { Reveal } from '../../components/ui/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { ButtonLink } from '../../components/ui/ButtonLink';
import { b2bApproach, b2bAudiences, manufacturingServices } from '../../data/content';
import { images } from '../../data/images';
import { useSEO } from '../../hooks/useSEO';

export function B2B() {
  useSEO({
    title: 'B2B Partnerships — Your Product Idea. Our Manufacturing Expertise.',
    description:
    'Whether you are launching your first wellness brand or expanding an existing portfolio, explore Vrukshya Vaidya Ayurveda as a potential manufacturing partner.',
    path: '/b2b',
    image: images.lab
  });

  return (
    <>
      <PageHero
        eyebrow="B2B / Partners"
        title="Your Product Idea. Our Manufacturing Expertise."
        crumbs={[{ label: 'B2B' }]}
        intro="Whether you're launching your first wellness brand or expanding an existing portfolio, Vrukshya Vaidya Ayurveda can be presented as a potential manufacturing partner.">
        
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/private-label#enquiry" arrow>
            Request a Consultation
          </ButtonLink>
          <ButtonLink to="/manufacturing" variant="outline">
            View Services
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-ivory" aria-hidden="true">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-3 gap-3 md:gap-5">
            <img src={images.lab} alt="" className="col-span-2 aspect-[16/9] w-full rounded-sm object-cover" />
            <img src={images.packaging} alt="" className="aspect-[8/9] h-full w-full rounded-sm object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32" aria-labelledby="approach-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <SectionHeader eyebrow="Our B2B Approach" title={<span id="approach-heading">From Understanding to Delivery</span>} />
          <ol className="mt-16 grid gap-px bg-charcoal/10 border border-charcoal/10 md:grid-cols-5">
            {b2bApproach.map((s, i) =>
            <Reveal as="li" key={s.title} delay={i * 0.06} className="flex flex-col bg-ivory p-7 md:min-h-[300px]">
                <span className="font-serif text-5xl text-gold">{i + 1}</span>
                <h3 className="mt-auto pt-10 text-[13px] font-bold uppercase tracking-[0.2em] text-forest">{s.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-charcoal/70">{s.description}</p>
              </Reveal>
            )}
          </ol>
        </div>
      </section>

      <section className="bg-forest py-24 md:py-32 text-ivory" aria-labelledby="b2b-services">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader tone="light" eyebrow="Capabilities" title={<span id="b2b-services">From concept to finished product</span>} />
            <Reveal>
              <p className="mt-6 text-[14px] text-ivory/65 leading-relaxed">
                Services are subject to Vrukshya Vaidya Ayurveda's actual manufacturing capabilities and licences, and will be confirmed per
                project.
              </p>
            </Reveal>
          </div>
          <ul className="lg:col-span-7 flex flex-wrap gap-2.5 content-start">
            {manufacturingServices.map((s) =>
            <li key={s.title} className="rounded-full border border-ivory/25 px-4 py-2.5 text-[14px] text-ivory/90">
                {s.title}
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32" aria-labelledby="b2b-audiences">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <SectionHeader title={<span id="b2b-audiences">Built for businesses across the wellness space</span>} />
          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-charcoal/10">
            {b2bAudiences.map((a) =>
            <li key={a} className="border-b border-charcoal/10 py-6 font-serif text-2xl text-forest">
                {a}
              </li>
            )}
          </ul>
          <Reveal className="mt-16 flex flex-col gap-6 rounded-md bg-beige p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-forest">Ready to discuss your product?</h2>
              <p className="mt-2 text-charcoal/70">Share your concept and we'll respond with next steps.</p>
            </div>
            <ButtonLink to="/private-label#enquiry" arrow>
              Develop Your Product
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>);

}