import React from 'react';
import { InfoIcon } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { ButtonLink } from '../components/ui/ButtonLink';
import { comparisonRows } from '../data/content';
import { images } from '../data/images';
import { useSEO } from '../hooks/useSEO';

export function AyurvedaVsNutraceutical() {
  useSEO({
    title: 'Ayurveda or Nutraceutical? Understanding the Difference',
    description:
    'Consumers often use the terms interchangeably, but Ayurvedic products and nutraceuticals are not necessarily the same regulatory category. Learn how category shapes ingredients, dosage, labelling and claims.',
    path: '/ayurveda-vs-nutraceutical'
  });

  return (
    <>
      <PageHero
        eyebrow="Consumer Education"
        title="Ayurveda or Nutraceutical? Understanding the Difference"
        crumbs={[{ label: 'Ayurveda vs Nutraceutical' }]}
        intro="Consumers often use the terms interchangeably, but they are not necessarily the same regulatory category." />
      

      <section className="bg-ivory pb-24" aria-label="Definitions">
        <div className="mx-auto grid max-w-site gap-6 px-5 md:px-8 lg:grid-cols-2 lg:px-12">
          <Reveal className="overflow-hidden rounded-sm bg-beige/60">
            <img src={images.ayurveda} alt="Traditional Ayurvedic preparation with copper vessels and churna powders" loading="lazy" className="aspect-[16/9] w-full object-cover" />
            <div className="p-8 md:p-10">
              <h2 className="font-serif text-4xl text-forest">Ayurvedic Products</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-charcoal/75">
                Products classified as Ayurvedic medicines or other applicable AYUSH-regulated products are governed under the relevant
                regulatory framework.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05} className="overflow-hidden rounded-sm bg-forest text-ivory">
            <img src={images.lab} alt="Botanical extracts in laboratory glassware" loading="lazy" className="aspect-[16/9] w-full object-cover" />
            <div className="p-8 md:p-10">
              <h2 className="font-serif text-4xl">Nutraceuticals</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ivory/80">
                Nutraceuticals fall under the FSSAI food regulatory framework and are intended for physiological benefits/maintenance of good
                health rather than disease treatment or cure.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory pb-24 md:pb-32" aria-labelledby="matters-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <Reveal>
            <h2 id="matters-heading" className="font-serif text-4xl md:text-5xl text-forest">Why this matters</h2>
            <p className="mt-4 text-[16px] text-charcoal/70">The category determines:</p>
          </Reveal>

          {/* Desktop table */}
          <Reveal className="mt-10 hidden md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Comparison of Ayurvedic products and nutraceuticals</caption>
              <thead>
                <tr className="border-b-2 border-forest">
                  <th scope="col" className="w-[22%] py-4 pr-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Aspect</th>
                  <th scope="col" className="w-[39%] py-4 pr-6 font-serif text-2xl font-medium text-forest">Ayurvedic Products</th>
                  <th scope="col" className="w-[39%] py-4 font-serif text-2xl font-medium text-forest">Nutraceuticals</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((r) =>
                <tr key={r.aspect} className="border-b border-charcoal/10 align-top">
                    <th scope="row" className="py-6 pr-6 font-serif text-xl font-medium text-forest">{r.aspect}</th>
                    <td className="py-6 pr-6 text-[15px] leading-relaxed text-charcoal/75">{r.ayurvedic}</td>
                    <td className="py-6 text-[15px] leading-relaxed text-charcoal/75">{r.nutraceutical}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </Reveal>

          {/* Mobile stacked */}
          <div className="mt-10 space-y-8 md:hidden">
            {comparisonRows.map((r) =>
            <div key={r.aspect} className="border-t border-forest/30 pt-5">
                <h3 className="font-serif text-2xl text-forest">{r.aspect}</h3>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">Ayurvedic Products</p>
                <p className="mt-1 text-[15px] leading-relaxed text-charcoal/75">{r.ayurvedic}</p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">Nutraceuticals</p>
                <p className="mt-1 text-[15px] leading-relaxed text-charcoal/75">{r.nutraceutical}</p>
              </div>
            )}
          </div>

          <Reveal className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-center">
            <p className="lg:col-span-8 flex items-start gap-3 rounded-md bg-beige/60 p-5 text-[13px] leading-relaxed text-charcoal/70">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
              This educational transparency can substantially improve consumer trust. Ayurveda Aahara has its own framework and claim
              restrictions. This page is a general summary, not legal or regulatory advice — always refer to current applicable regulations.
            </p>
            <div className="lg:col-span-4 lg:text-right">
              <ButtonLink to="/journal" variant="outline" arrow>
                Read the Journal
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>);

}