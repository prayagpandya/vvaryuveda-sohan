import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { PlaceholderTag } from '../ui/PlaceholderTag';
import { products } from '../../data/products';

export function FeaturedConcepts() {
  return (
    <section className="bg-beige/50 py-24 md:py-32" aria-labelledby="concepts-heading">
      <div className="mx-auto grid max-w-site gap-14 px-5 md:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                Portfolio Concepts
              </p>
              <h2 id="concepts-heading" className="font-serif text-[2.4rem] leading-[1.05] md:text-5xl font-medium text-forest">
                A Portfolio Taking Shape
              </h2>
              <p className="mt-6 text-[16px] leading-relaxed text-charcoal/75">
                Sample product concepts that illustrate the intended Vrukshya portfolio. Final names, ingredients, dosage, category and licence
                details will be tied to actual formulations and regulatory classification.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-8 border-t border-charcoal/15">
          {products.map((p, i) =>
          <Reveal as="li" key={p.slug} delay={i * 0.04} className="border-b border-charcoal/15">
              <Link to={`/products/${p.slug}`} className="group grid grid-cols-[88px_1fr_auto] sm:grid-cols-[132px_1fr_auto] items-center gap-5 sm:gap-8 py-6">
                <div className="overflow-hidden rounded-sm">
                  <img src={p.image} alt="" loading="lazy" className="aspect-square w-full object-cover transition-transform duration-300 ease-premium group-hover:scale-[1.06]" />
                </div>
                <div className="min-w-0">
                  <PlaceholderTag label="Product Concept" />
                  <h3 className="mt-2.5 font-serif text-2xl sm:text-[2rem] leading-tight text-forest transition-colors duration-150 group-hover:text-gold-deep">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-[14px] sm:text-[15px] text-charcoal/70">{p.tagline}</p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/25 text-forest transition-[background-color,color,border-color] duration-200 group-hover:border-forest group-hover:bg-forest group-hover:text-ivory">
                  <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          )}
        </ol>
      </div>
    </section>);

}