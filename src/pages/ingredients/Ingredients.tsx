import React, { useMemo, useState } from 'react';
import { SearchIcon, XIcon } from 'lucide-react';
import { PageHero } from '../../components/ui/PageHero';
import { Reveal } from '../../components/ui/Reveal';
import { IngredientCard } from '../../components/ingredients/IngredientCard';
import { ingredients } from '../../data/ingredients';
import { useSEO } from '../../hooks/useSEO';
import type { PlantPart } from '../../types/content';

const parts: ('All' | PlantPart)[] = ['All', 'Root', 'Rhizome', 'Fruit', 'Leaf', 'Stem', 'Resin', 'Whole plant'];

export function Ingredients() {
  const [query, setQuery] = useState('');
  const [part, setPart] = useState<'All' | PlantPart>('All');

  useSEO({
    title: 'Know Your Ingredients — Ayurvedic Botanical Library',
    description:
    'Explore Ashwagandha, Amla, Turmeric, Triphala, Shatavari, Brahmi, Guduchi, Tulsi, Ginger, Moringa, Neem and Boswellia — botanical names, plant parts, traditional context and quality considerations.',
    path: '/ingredients'
  });

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ingredients.filter(
      (i) =>
      (part === 'All' || i.partGroup === part) && (
      !q || i.name.toLowerCase().includes(q) || i.botanicalName.toLowerCase().includes(q) || i.summary.toLowerCase().includes(q))
    );
  }, [query, part]);

  return (
    <>
      <PageHero
        eyebrow="Know Your Ingredients"
        title="Instead of only selling products, educate."
        crumbs={[{ label: 'Ingredients' }]}
        intro="An open library of the botanicals at the heart of Ayurvedic and nutraceutical wellness — each with its botanical name, plant part used, traditional Ayurvedic context, quality considerations and precautions." />
      

      <section className="bg-ivory pb-28" aria-label="Ingredient library">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <div className="flex flex-col gap-4 border-y border-charcoal/10 py-5 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative block w-full lg:max-w-sm">
              <span className="sr-only">Search ingredients</span>
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/45" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or botanical name"
                className="w-full rounded-full border border-charcoal/15 bg-white/60 py-3 pl-11 pr-11 text-[15px] placeholder:text-charcoal/45 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20" />
              
              {query &&
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-charcoal/55 hover:text-forest">
                  <XIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              }
            </label>
            <div role="group" aria-label="Filter by plant part used" className="no-scrollbar flex gap-2 overflow-x-auto">
              {parts.map((p) =>
              <button
                key={p}
                type="button"
                aria-pressed={part === p}
                onClick={() => setPart(p)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 text-[13px] font-medium transition-[background-color,border-color,color] duration-150 ${
                part === p ? 'border-forest bg-forest text-ivory' : 'border-charcoal/15 text-charcoal/80 hover:border-forest/50'}`
                }>
                
                  {p}
                </button>
              )}
            </div>
          </div>

          <p className="mt-6 text-[13px] text-charcoal/60" aria-live="polite">
            {results.length} {results.length === 1 ? 'ingredient' : 'ingredients'}
          </p>

          {results.length > 0 ?
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
              {results.map((ing, i) =>
            <Reveal as="li" key={ing.slug} delay={i % 4 * 0.04}>
                  <IngredientCard ingredient={ing} />
                </Reveal>
            )}
            </ul> :

          <div className="mt-10 rounded-md border border-dashed border-charcoal/20 p-12 text-center">
              <p className="font-serif text-2xl text-forest">No ingredients match your search.</p>
              <button
              type="button"
              onClick={() => {
                setQuery('');
                setPart('All');
              }}
              className="mt-4 min-h-[44px] text-[12px] font-semibold uppercase tracking-[0.16em] text-forest underline decoration-gold underline-offset-4">
              
                Clear filters
              </button>
            </div>
          }

          <p className="mt-16 max-w-3xl text-[12px] leading-relaxed text-charcoal/55">
            Ingredient information is provided for general education about botanical and traditional context. It does not describe the
            effects of any specific product and is not medical advice.
          </p>
        </div>
      </section>
    </>);

}