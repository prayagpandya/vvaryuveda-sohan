import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/ButtonLink';
import { CategoryCard } from '../products/CategoryCard';
import { categories } from '../../data/categories';

export function CategoryShowcase() {
  const [first, second, ...rest] = categories;

  return (
    <section className="bg-ivory py-24 md:py-32" aria-labelledby="categories-heading">
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Product Categories"
            title={<span id="categories-heading">Discover Your Everyday Wellness</span>}
            intro="Ayurvedic formulations, herbal products, botanical wellness solutions and nutraceutical products — organised so you can explore by category." />
          
          <Reveal className="shrink-0">
            <ButtonLink to="/products" variant="outline" arrow>
              All Categories
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2">
          <Reveal className="h-full">
            <CategoryCard category={first} size="large" />
          </Reveal>
          <Reveal className="h-full" delay={0.05}>
            <CategoryCard category={second} size="large" />
          </Reveal>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((c, i) =>
          <Reveal key={c.slug} className="h-full" delay={i % 3 * 0.05}>
              <CategoryCard category={c} />
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}