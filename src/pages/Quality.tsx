import React from 'react';
import { FileCheck2Icon } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ProcessTimeline } from '../components/process/ProcessTimeline';
import { qualityPriorities, qualityTimeline, transparencyItems } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { images } from '../data/images';
import { useSEO } from '../hooks/useSEO';

export function Quality() {
  useSEO({
    title: 'Quality You Can Understand',
    description:
    'Quality begins with the raw material and continues through formulation, manufacturing, testing, packaging and storage. Explore the Vrukshya Vaidya Ayurveda quality approach.',
    path: '/quality',
    image: images.lab
  });

  const certs = siteConfig.certifications;

  return (
    <>
      <PageHero
        eyebrow="Quality"
        title="Quality You Can Understand"
        crumbs={[{ label: 'Quality' }]}
        image={images.lab}
        imageAlt="Laboratory glassware holding botanical extracts beside a precision balance"
        intro={
        <>
            <p className="font-serif text-2xl md:text-3xl italic text-gold-deep">Quality is more than a certificate.</p>
            <p className="mt-5">It begins with the raw material and continues through formulation, manufacturing, testing, packaging and storage.</p>
          </>
        } />
      

      <section className="bg-ivory pb-24 md:pb-32" aria-labelledby="approach-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 grid gap-14 border-t border-charcoal/10 pt-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeader eyebrow="Our quality approach" title={<span id="approach-heading">Nine stages, from raw material to you.</span>} />
            </div>
          </div>
          <div className="lg:col-span-8">
            <ProcessTimeline steps={qualityTimeline} />
          </div>
        </div>
      </section>

      <section className="bg-forest py-24 md:py-32 text-ivory" aria-labelledby="priorities-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <SectionHeader tone="light" eyebrow="Our quality priorities" title={<span id="priorities-heading">What we pay attention to</span>} />
          <ul className="mt-14 grid gap-px bg-ivory/15 border border-ivory/15 sm:grid-cols-2 lg:grid-cols-3">
            {qualityPriorities.map((q, i) =>
            <Reveal as="li" key={q} delay={i % 3 * 0.04} className="bg-forest p-8">
                <span className="block h-px w-8 bg-gold" aria-hidden="true" />
                <p className="mt-6 font-serif text-[1.9rem] leading-tight text-ivory">{q}</p>
              </Reveal>
            )}
          </ul>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32" aria-labelledby="certs-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Certifications & Licences" title={<span id="certs-heading">Verified credentials only</span>} />
          </div>
          <Reveal className="lg:col-span-7">
            {certs.length > 0 ?
            <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
                {certs.map((c) =>
              <li key={c.name} className="flex items-center justify-between gap-4 py-5">
                    <span>
                      <span className="block font-serif text-2xl text-forest">{c.name}</span>
                      <span className="text-[13px] text-charcoal/60">
                        {c.issuer} · {c.reference}
                      </span>
                    </span>
                    {c.documentUrl &&
                <a href={c.documentUrl} target="_blank" rel="noopener noreferrer" className="text-[12px] font-semibold uppercase tracking-[0.14em] text-forest underline decoration-gold underline-offset-4">
                        View
                      </a>
                }
                  </li>
              )}
              </ul> :

            <div className="flex items-start gap-4 rounded-md border border-dashed border-gold/60 bg-white/40 p-8">
                <FileCheck2Icon className="mt-1 h-6 w-6 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="font-serif text-2xl text-forest">Credentials will appear here once verified.</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-charcoal/70">
                    Claims such as GMP, ISO, AYUSH licence, FSSAI licence, NABL testing, third-party laboratory testing or organic certification
                    will only be displayed if Vrukshya Vaidya Ayurveda actually holds the relevant certificate or licence.
                  </p>
                </div>
              </div>
            }
          </Reveal>
        </div>
      </section>

      <section id="transparency" className="bg-beige/60 py-24 md:py-32 scroll-mt-20" aria-labelledby="transparency-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Transparency"
              title={<span id="transparency-heading">What's Inside Your Product?</span>}
              intro="Modern consumers want to know more than a product name. We believe product information should be easy to understand." />
            
          </div>
          <Reveal className="lg:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">Where applicable, product pages should provide</p>
            <ul className="mt-4 grid sm:grid-cols-2 border-t border-charcoal/15">
              {transparencyItems.map((t) =>
              <li key={t} className="border-b border-charcoal/15 py-4 font-serif text-2xl text-forest sm:pr-6">
                  {t}
                </li>
              )}
            </ul>
            <p className="mt-6 text-[13px] leading-relaxed text-charcoal/65">
              This is especially important for nutraceuticals because FSSAI's framework specifies information such as recommended usage,
              duration where applicable, warnings and relevant nutrient/substance information on labels.
            </p>
          </Reveal>
        </div>
      </section>
    </>);

}