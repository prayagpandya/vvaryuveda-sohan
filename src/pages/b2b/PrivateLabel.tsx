import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PageHero } from '../../components/ui/PageHero';
import { Reveal } from '../../components/ui/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { ButtonLink } from '../../components/ui/ButtonLink';
import { PrivateLabelForm } from '../../components/forms/PrivateLabelForm';
import { b2bAudiences, privateLabelProcess } from '../../data/content';
import { images } from '../../data/images';
import { useSEO } from '../../hooks/useSEO';

export function PrivateLabel() {
  const reduce = useReducedMotion();
  useSEO({
    title: 'Private Label & Third-Party Manufacturing — Build Your Wellness Brand',
    description:
    'Have a wellness idea but no manufacturing infrastructure? Move from idea to formulation, prototype, testing, packaging, production and market with Vrukshya Vaidya Ayurveda.',
    path: '/private-label',
    image: images.packaging
  });

  return (
    <>
      <PageHero
        eyebrow="Private Label / Third-Party Manufacturing"
        title="Build Your Wellness Brand With Us"
        crumbs={[{ label: 'Manufacturing', to: '/manufacturing' }, { label: 'Private Label' }]}
        image={images.packaging}
        imageAlt="Amber glass bottles and jars with blank labels beside dried herbs"
        intro={
        <>
            <p className="font-serif text-2xl md:text-3xl italic text-gold-deep">Have a wellness idea but don't have manufacturing infrastructure?</p>
            <p className="mt-5">Our third-party manufacturing model can help businesses move from idea to market.</p>
          </>
        }>
        
        <ButtonLink href="#enquiry" arrow>
          Develop Your Product
        </ButtonLink>
      </PageHero>

      <section className="bg-forest py-24 md:py-28 text-ivory overflow-hidden" aria-labelledby="pl-process">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <h2 id="pl-process" className="font-serif text-4xl md:text-5xl">From Idea to Market</h2>
          <ol className="mt-14 grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-7">
            {privateLabelProcess.map((s, i) =>
            <motion.li
              key={s}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.28, delay: i * 0.06, ease: [0.23, 1, 0.32, 1] }}
              className="relative border-t border-ivory/20 py-6 lg:pr-4">
              
                <span className={`absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full ${i === privateLabelProcess.length - 1 ? 'bg-gold' : 'bg-gold-soft'}`} aria-hidden="true" />
                <p className="font-serif text-lg text-gold-soft">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-ivory">{s}</p>
              </motion.li>
            )}
          </ol>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32" aria-labelledby="audiences-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Who We Work With" title={<span id="audiences-heading">We can potentially work with</span>} />
          </div>
          <ul className="lg:col-span-7 grid sm:grid-cols-2 border-t border-charcoal/10">
            {b2bAudiences.map((a, i) =>
            <Reveal as="li" key={a} delay={i % 2 * 0.04} className="border-b border-charcoal/10 py-5 font-serif text-2xl text-forest sm:pr-6">
                {a}
              </Reveal>
            )}
          </ul>
        </div>
      </section>

      <section id="enquiry" className="bg-beige/60 py-24 md:py-32 scroll-mt-20" aria-labelledby="form-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="Private Label Enquiry"
              title={<span id="form-heading">Tell Us About Your Product</span>}
              intro="Share a few details and our team will get in touch to discuss your product concept, format and manufacturing requirements." />
            
          </div>
          <Reveal className="lg:col-span-8 rounded-md bg-ivory p-6 md:p-10">
            <PrivateLabelForm />
          </Reveal>
        </div>
      </section>
    </>);

}