import React from 'react';
import { Reveal } from '../ui/Reveal';
import { introPoints } from '../../data/content';
import { images } from '../../data/images';

export function HomeIntro() {
  return (
    <section className="bg-ivory py-24 md:py-32" aria-labelledby="intro-heading">
      <div className="mx-auto grid max-w-site gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-20 lg:px-12">
        <Reveal className="lg:col-span-5 order-2 lg:order-1">
          <div className="overflow-hidden rounded-sm">
            <img
              src={images.intro}
              alt="Stone mortar and pestle with ground herbs, dried botanicals and tulsi leaves on linen"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover" />
            
          </div>
        </Reveal>

        <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
          <Reveal>
            <h2 id="intro-heading" className="font-serif text-[2.4rem] leading-[1.05] md:text-5xl lg:text-[3.6rem] font-medium text-forest">
              Wellness Begins With What You Choose Every Day
            </h2>
            <p className="mt-7 font-serif text-2xl italic text-charcoal/80 max-w-xl">
              Modern lifestyles have changed dramatically, but the fundamental principles of wellbeing remain timeless.
            </p>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-charcoal/75">
              Vrukshya Vaidya Ayurveda brings the wisdom of Ayurveda into contemporary wellness through thoughtfully developed{' '}
              <strong className="font-semibold text-forest">Ayurvedic products, herbal formulations and nutraceutical solutions</strong>.
            </p>
            <p className="mt-10 text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
              Our approach combines traditional knowledge with modern expectations of
            </p>
          </Reveal>

          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 xl:grid-cols-3 border-t border-charcoal/10">
            {introPoints.map((p, i) =>
            <Reveal as="li" key={p.title} delay={i * 0.04} className="border-b border-charcoal/10 py-5">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-forest">{p.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-charcoal/65">{p.text}</p>
              </Reveal>
            )}
          </ul>

          <Reveal>
            <p className="mt-10 font-serif text-xl text-forest">We believe wellness should become part of everyday life—not an occasional intervention.</p>
          </Reveal>
        </div>
      </div>
    </section>);

}