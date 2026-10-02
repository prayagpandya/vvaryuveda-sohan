import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { InfoIcon } from 'lucide-react';
import { PageHero } from '../../components/ui/PageHero';
import { Reveal } from '../../components/ui/Reveal';
import { ProductConceptCard } from '../../components/products/ProductConceptCard';
import { ProductFinder } from '../../components/products/ProductFinder';
import { categories, productFormats } from '../../data/categories';
import { products } from '../../data/products';
import { botanicalApproach } from '../../data/content';
import { useSEO } from '../../hooks/useSEO';
import type { CategorySlug } from '../../types/content';

export function Products() {
  const [params, setParams] = useSearchParams();
  const active = params.get('category') as CategorySlug | null ?? null;
  const category = categories.find((c) => c.slug === active) ?? null;

  const visible = useMemo(() => category ? products.filter((p) => p.categories.includes(category.slug)) : products, [category]);

  useSEO({
    title: category ? `${category.name} | Products` : 'Products — Ayurvedic, Nutraceutical & Herbal Wellness',
    description: category ?
    `${category.headline}. ${category.description}` :
    'Explore Vrukshya Vaidya Ayurveda product categories: Ayurvedic products, nutraceuticals, herbal wellness, women’s and men’s wellness, daily wellness, joint & mobility and healthy ageing.',
    path: category ? `/products?category=${category.slug}` : '/products'
  });

  const select = (slug: CategorySlug | null) => {
    if (slug) setParams({ category: slug }, { replace: true });else
    setParams({}, { replace: true });
  };

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Discover Your Everyday Wellness"
        crumbs={[{ label: 'Products' }]}
        intro="Ayurvedic Products • Nutraceuticals • Herbal Wellness • Botanical Nutrition. Explore our categories and the product concepts that shape the Vrukshya portfolio." />
      

      <section className="bg-ivory pb-24" aria-label="Product categories and concepts">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          {/* Filter */}
          <div className="sticky top-[72px] z-30 -mx-5 bg-ivory/95 px-5 py-4 backdrop-blur-md md:-mx-8 md:px-8 lg:-mx-12 lg:px-12 border-b border-charcoal/10">
            <div role="tablist" aria-label="Filter by category" className="no-scrollbar flex gap-2 overflow-x-auto">
              {[{ slug: null, name: 'All' } as {slug: CategorySlug | null;name: string;}, ...categories].map((c) => {
                const isActive = c.slug === active;
                return (
                  <button
                    key={c.name}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => select(c.slug)}
                    className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-5 text-[13px] font-medium transition-[background-color,border-color,color] duration-150 ${
                    isActive ? 'border-forest bg-forest text-ivory' : 'border-charcoal/15 text-charcoal/80 hover:border-forest/50'}`
                    }>
                    
                    {c.name}
                  </button>);

              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active ?? 'all'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}>
              
              {category ?
              <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-16">
                  <div className="lg:col-span-5">
                    <img src={category.image} alt="" className="aspect-[4/3] w-full rounded-sm object-cover" />
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">{category.name}</p>
                    <h2 className="mt-3 font-serif text-4xl md:text-5xl leading-[1.05] text-forest">{category.headline}</h2>
                    <p className="mt-5 text-[16px] leading-relaxed text-charcoal/75">{category.intro}</p>
                    <h3 className="mt-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">
                      {category.slug === 'herbal' ? 'Our botanical approach' : 'Potential portfolio'}
                    </h3>
                    {category.slug === 'herbal' ?
                  <ol className="mt-4 grid gap-x-8 sm:grid-cols-2">
                        {botanicalApproach.map((s, i) =>
                    <li key={s.title} className="border-b border-charcoal/10 py-4">
                            <p className="font-serif text-xl text-forest">
                              <span className="mr-2 text-gold-deep">{i + 1}.</span>
                              {s.title}
                            </p>
                            <p className="mt-1 text-[14px] text-charcoal/65">{s.description}</p>
                          </li>
                    )}
                      </ol> :

                  <ul className="mt-4 flex flex-wrap gap-2">
                        {category.portfolio.map((item) =>
                    <li key={item} className="rounded-full border border-charcoal/15 bg-white/50 px-4 py-2 text-[13px] text-charcoal/80">
                            {item}
                          </li>
                    )}
                      </ul>
                  }
                    {category.note &&
                  <p className="mt-6 flex items-start gap-2.5 text-[13px] leading-relaxed text-charcoal/65">
                        <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                        {category.note}
                      </p>
                  }
                    <p className="mt-3 text-[12px] text-charcoal/55">Actual categories will be shown only where compliant products are available.</p>
                  </div>
                </div> :

              <div className="py-16 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                  {categories.map((c) =>
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => select(c.slug)}
                  className="group flex items-center gap-4 border-b border-charcoal/10 pb-6 text-left">
                  
                      <img src={c.image} alt="" className="h-16 w-16 shrink-0 rounded-sm object-cover transition-transform duration-200 group-hover:scale-105" />
                      <span>
                        <span className="block font-serif text-xl text-forest group-hover:text-gold-deep transition-colors duration-150">{c.name}</span>
                        <span className="block text-[13px] text-charcoal/65 leading-snug">{c.description}</span>
                      </span>
                    </button>
                )}
                </div>
              }

              <div className="flex items-end justify-between gap-4 border-t border-charcoal/10 pt-12">
                <h2 className="font-serif text-3xl md:text-4xl text-forest">
                  Product Concepts <span className="text-charcoal/40">({visible.length})</span>
                </h2>
              </div>
              {visible.length > 0 ?
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {visible.map((p) =>
                <ProductConceptCard key={p.slug} product={p} />
                )}
                </div> :

              <div className="mt-8 rounded-md border border-dashed border-charcoal/20 p-10 text-center">
                  <p className="font-serif text-2xl text-forest">Products in this category are being developed.</p>
                  <p className="mt-2 text-[14px] text-charcoal/65">
                    Have questions about this range?{' '}
                    <Link to="/contact" className="text-forest underline decoration-gold underline-offset-4">
                      Talk to our team
                    </Link>
                    .
                  </p>
                </div>
              }
              <p className="mt-6 text-[12px] text-charcoal/55">
                All items are portfolio concepts. Final product names, ingredients, dosage, category and licence details will reflect actual
                formulations and regulatory classification.
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="bg-beige/50 py-24 md:py-32" aria-label="Find your product">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <ProductFinder />
        </div>
      </section>

      <section className="bg-ivory py-24" aria-labelledby="formats-heading">
        <Reveal className="mx-auto max-w-site px-5 md:px-8 lg:px-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="formats-heading" className="font-serif text-4xl md:text-5xl text-forest leading-[1.05]">
              Convenient Contemporary Formats
            </h2>
            <p className="mt-5 text-charcoal/70 leading-relaxed">Only formats actually available in the portfolio will be listed on final product pages.</p>
            <Link to="/ayurveda-vs-nutraceutical" className="mt-6 inline-flex min-h-[44px] items-center text-[12px] font-semibold uppercase tracking-[0.16em] text-forest underline decoration-gold underline-offset-4">
              Ayurveda or Nutraceutical? Understand the difference
            </Link>
          </div>
          <ul className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 border-t border-l border-charcoal/10">
            {productFormats.map((f) =>
            <li key={f} className="border-b border-r border-charcoal/10 px-5 py-7 font-serif text-2xl text-forest">
                {f}
              </li>
            )}
          </ul>
        </Reveal>
      </section>
    </>);

}