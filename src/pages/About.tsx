import React from 'react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ButtonLink } from '../components/ui/ButtonLink';
import { PhilosophyPillars } from '../components/home/PhilosophyPillars';
import { PositioningJourney } from '../components/home/PositioningJourney';
import { ResponsibleWellness } from '../components/home/ResponsibleWellness';
import { Logo } from '../components/Logo';
import { useSEO } from '../hooks/useSEO';
import { images } from '../data/images';
import { brandCombines, modernLifestyle, treeMeaning } from '../data/content';
import { productFormats } from '../data/categories';

const promises = ['Thoughtfully formulated.', 'Consistently manufactured.', 'Responsibly communicated.', "Designed for today's lifestyle."];

export function About() {
  useSEO({
    title: 'About Us — A Modern Ayurvedic Wellness Company',
    description:
    'Vrukshya Vaidya Ayurveda is an Ayurvedic and nutraceutical wellness company developing products inspired by traditional Indian wellness knowledge and modern consumer needs.',
    path: '/about',
    image: images.ayurveda
  });

  return (
    <>
      <PageHero
        eyebrow="About Vrukshya Vaidya Ayurveda"
        title="A Modern Ayurvedic Wellness Company"
        crumbs={[{ label: 'About' }]}
        intro={
        <p>
            Vrukshya Vaidya Ayurveda is an Ayurvedic and nutraceutical wellness company focused on developing and manufacturing products
            inspired by <strong className="font-semibold text-forest">traditional Indian wellness knowledge and modern consumer needs</strong>.
          </p>
        }
        image={images.ayurveda}
        imageAlt="Copper vessel and brass bowls of Ayurvedic churna powders on warm stone" />
      

      {/* Our Story */}
      <section id="story" className="bg-ivory pb-24 md:pb-32 scroll-mt-24" aria-labelledby="story-heading">
        <div className="mx-auto grid max-w-site gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-20 lg:px-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Our Story" title={<span id="story-heading">Products shaped by tradition and today.</span>} />
          </div>
          <Reveal className="lg:col-span-7 space-y-6 text-[17px] leading-relaxed text-charcoal/75">
            <p>Our portfolio can encompass Ayurvedic formulations, herbal products, botanical wellness solutions and nutraceutical products.</p>
            <p>We work with manufacturing and formulation capabilities to create products that are:</p>
            <ul className="border-t border-charcoal/10">
              {promises.map((p) =>
              <li key={p} className="border-b border-charcoal/10 py-5 font-serif text-3xl md:text-4xl text-forest">
                  {p}
                </li>
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Why Vrukshya */}
      <section className="bg-forest py-24 md:py-32 text-ivory" aria-labelledby="name-heading">
        <div className="mx-auto grid max-w-site gap-14 px-5 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-20 lg:px-12">
          <Reveal className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-md bg-ivory p-10">
              <Logo className="mx-auto w-full" blend />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <SectionHeader tone="light" eyebrow="Brand Story" title={<span id="name-heading">Why “Vrukshya”?</span>} />
            <Reveal className="mt-6 text-[17px] leading-relaxed text-ivory/80 max-w-xl">
              <p>The name evokes the idea of the tree—a symbol of life, nourishment, growth, roots and continuity.</p>
              <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-soft">A tree connects</p>
            </Reveal>
            <ul className="mt-4 grid grid-cols-2 sm:grid-cols-5 border-t border-ivory/15">
              {treeMeaning.map((t, i) =>
              <Reveal as="li" key={t.part} delay={i * 0.05} className="border-b border-ivory/15 py-5 sm:border-b-0 sm:pr-4">
                  <p className="text-[12px] uppercase tracking-[0.16em] text-ivory/60">{t.part}</p>
                  <p className="mt-1 font-serif text-2xl text-gold-soft">{t.meaning}</p>
                </Reveal>
              )}
            </ul>
            <Reveal>
              <p className="mt-10 font-serif text-3xl italic text-ivory">Like a tree, true wellness grows from strong roots.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <PhilosophyPillars />

      {/* Ayurveda + Modern Wellness */}
      <section id="modern-ayurveda" className="bg-ivory py-24 md:py-32 scroll-mt-24" aria-labelledby="modern-heading">
        <div className="mx-auto grid max-w-site gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-20 lg:px-12">
          <Reveal className="lg:col-span-5">
            <img src={images.daily} alt="A calm morning wellness routine with herbal tea, warm water and tulsi leaves" loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover" />
          </Reveal>
          <div className="lg:col-span-7">
            <SectionHeader eyebrow="Ayurveda + Modern Wellness" title={<span id="modern-heading">Ayurveda for the Way We Live Today</span>} />
            <Reveal>
              <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
                {modernLifestyle.map((m) =>
                <li key={m} className="border-b border-charcoal/10 py-3.5 font-serif text-2xl text-charcoal/75">
                    {m}
                  </li>
                )}
              </ul>
              <p className="mt-8 text-[17px] leading-relaxed text-charcoal/75">
                Ayurveda's principles can inspire a more balanced approach to everyday living. Vrukshya Vaidya Ayurveda translates that
                philosophy into <strong className="font-semibold text-forest">convenient contemporary product formats</strong>.
              </p>
              <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">Our formats may include</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {productFormats.map((f) =>
                <li key={f} className="rounded-full border border-charcoal/15 bg-white/50 px-4 py-2 text-[13px] text-charcoal/80">
                    {f}
                  </li>
                )}
              </ul>
              <p className="mt-4 text-[12px] text-charcoal/55">Formats shown are indicative; availability depends on the confirmed portfolio.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <PositioningJourney />
      <ResponsibleWellness />

      {/* Brand statement */}
      <section className="bg-beige py-24 md:py-32" aria-labelledby="statement-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader
              title={<span id="statement-heading">Rooted in Wisdom. Growing With Science.</span>}
              intro="Vrukshya Vaidya Ayurveda respects where Ayurveda comes from while embracing where modern wellness is going." />
            
            <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/quality" arrow>
                Our Quality Approach
              </ButtonLink>
              <ButtonLink to="/farm-to-formula" variant="outline">
                Farm to Formula
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">We combine</p>
            <ol className="mt-4 border-t border-forest/20">
              {brandCombines.map((b, i) =>
              <li key={b} className="flex items-baseline gap-5 border-b border-forest/20 py-5">
                  <span className="font-serif text-lg text-gold-deep w-6">{i + 1}</span>
                  <span className="font-serif text-2xl md:text-3xl text-forest">{b}</span>
                </li>
              )}
            </ol>
            <p className="mt-6 text-[15px] text-charcoal/70">to create wellness products designed for contemporary consumers.</p>
          </Reveal>
        </div>
      </section>
    </>);

}