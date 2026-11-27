import React from 'react';
import { InfoIcon } from 'lucide-react';
import { PageHero } from '../../components/ui/PageHero';
import { Reveal } from '../../components/ui/Reveal';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { ButtonLink } from '../../components/ui/ButtonLink';
import { ProcessTimeline } from '../../components/process/ProcessTimeline';
import { manufacturingServices, qualityTimeline } from '../../data/content';
import { productFormats } from '../../data/categories';
import { images } from '../../data/images';
import { useSEO } from '../../hooks/useSEO';

export function Manufacturing() {
  useSEO({
    title: 'Ayurvedic & Nutraceutical Manufacturing — From Concept to Finished Product',
    description:
    'VRIKSHA VAIDYA AYURVEDA as a manufacturing partner for businesses developing products in the Ayurvedic, herbal and nutraceutical wellness space.',
    path: '/manufacturing',
    image: images.manufacturing
  });

  return (
    <>
      <PageHero
        eyebrow="Third-Party Manufacturing"
        title="Ayurvedic & Nutraceutical Manufacturing"
        crumbs={[{ label: 'Manufacturing' }]}
        image={images.manufacturing}
        imageAlt="Herbal capsules flowing from encapsulation equipment"
        intro={
        <>
            <p className="font-serif text-2xl md:text-3xl italic text-gold-deep">From Concept to Finished Product</p>
            <p className="mt-5">
              VRIKSHA VAIDYA AYURVEDA can be positioned as a manufacturing partner for businesses seeking to develop products in the{' '}
              <strong className="font-semibold text-forest">Ayurvedic, herbal and nutraceutical wellness space</strong>, subject to its actual
              manufacturing capabilities and licences.
            </p>
          </>
        }>
        
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/private-label#enquiry" arrow>
            Develop Your Product
          </ButtonLink>
          <ButtonLink to="/b2b" variant="outline">
            Our B2B Approach
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-beige/40 py-20 md:py-28" aria-labelledby="manufacturing-gallery-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <SectionHeader
              eyebrow="From Botanical to Finished Form"
              title={<span id="manufacturing-gallery-heading">A closer look at Ayurvedic manufacturing</span>}
              intro="A visual overview of herbal raw materials, processing, production equipment, laboratory testing and finished-product handling."
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { src: images.ayurveda, alt: 'Traditional botanical ingredients and herbal raw materials', label: 'Botanical raw materials' },
              { src: images.triphala, alt: 'Whole herbs and carefully prepared herbal powders', label: 'Herbal processing' },
              { src: images.manufacturing, alt: 'Capsule production equipment in a clean manufacturing environment', label: 'Production equipment' },
              { src: images.lab, alt: 'Laboratory testing and quality checks for botanical materials', label: 'Laboratory quality checks' },
              { src: images.packaging, alt: 'Herbal products prepared for careful packaging', label: 'Hygienic product handling' }
            ].map((image) => (
              <figure key={image.label} className="overflow-hidden rounded-sm bg-ivory shadow-sm">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-premium hover:scale-[1.03]"
                />
                <figcaption className="px-5 py-4 font-serif text-xl text-forest">{image.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-ivory pb-24 md:pb-32 scroll-mt-24" aria-labelledby="services-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <div className="grid gap-8 border-t border-charcoal/10 pt-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader title={<span id="services-heading">Services can include</span>} />
              <Reveal>
                <p className="mt-6 flex items-start gap-2.5 rounded-md bg-beige/60 p-4 text-[13px] leading-relaxed text-charcoal/70">
                  <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  Editable service list — only services actually offered and confirmed by VRIKSHA VAIDYA AYURVEDA will be presented as
                  available.
                </p>
              </Reveal>
            </div>
            <ol className="lg:col-span-8 grid sm:grid-cols-2 border-t border-charcoal/10 sm:border-t-0">
              {manufacturingServices.map((s, i) =>
              <Reveal
                as="li"
                key={s.title}
                delay={i % 2 * 0.04}
                className={`border-b border-charcoal/10 py-7 sm:pr-8 ${i % 2 === 1 ? 'sm:border-l sm:pl-8' : ''} ${i < 2 ? 'sm:border-t' : ''}`}>
                
                  <h3 className="font-serif text-2xl text-forest">{s.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-charcoal/65">{s.description}</p>
                </Reveal>
              )}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-forest py-24 md:py-32 text-ivory" aria-labelledby="formats-mfg-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader tone="light" eyebrow="Dosage Form Development" title={<span id="formats-mfg-heading">Formats may include</span>} />
            <Reveal>
              <p className="mt-6 text-ivory/70 leading-relaxed">Only formats actually available through confirmed manufacturing capabilities will be listed.</p>
            </Reveal>
          </div>
          <ul className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-px bg-ivory/15 border border-ivory/15">
            {productFormats.map((f) =>
            <li key={f} className="bg-forest px-5 py-8 font-serif text-2xl text-ivory">
                {f}
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className="bg-ivory py-24 md:py-32" aria-labelledby="mfg-quality-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeader eyebrow="Quality Approach" title={<span id="mfg-quality-heading">Quality is more than a certificate.</span>} />
              <Reveal>
                <img src={images.lab} alt="Botanical extracts in laboratory glassware" loading="lazy" className="mt-10 aspect-[4/3] w-full rounded-sm object-cover" />
                <div className="mt-8">
                  <ButtonLink to="/quality" variant="outline" arrow>
                    Quality Page
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ProcessTimeline steps={qualityTimeline} />
          </div>
        </div>
      </section>

      <section className="bg-beige py-20" aria-labelledby="mfg-cta">
        <Reveal className="mx-auto flex max-w-site flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between md:px-8 lg:px-12">
          <h2 id="mfg-cta" className="font-serif text-4xl md:text-5xl text-forest max-w-2xl leading-[1.05]">
            Have a wellness idea but don't have manufacturing infrastructure?
          </h2>
          <ButtonLink to="/private-label#enquiry" arrow>
            Develop Your Product
          </ButtonLink>
        </Reveal>
      </section>
    </>);

}