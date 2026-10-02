import React from 'react';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/ButtonLink';
import { Logo } from '../Logo';

export function FinalCTA() {
  return (
    <section className="bg-beige py-24 md:py-32" aria-labelledby="final-cta-heading">
      <Reveal className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <Logo className="mx-auto w-20" blend />
        <h2 id="final-cta-heading" className="mt-8 font-serif text-[2.6rem] leading-[1.05] md:text-6xl font-medium text-forest">
          Begin Your Journey Toward Thoughtful Wellness
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-charcoal/75">
          Explore Ayurvedic and nutraceutical products created with a respect for tradition and a commitment to responsible modern wellness.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/products" arrow>
            Explore Products
          </ButtonLink>
          <ButtonLink to="/contact" variant="outline">
            Talk To Our Team
          </ButtonLink>
        </div>
      </Reveal>
    </section>);

}