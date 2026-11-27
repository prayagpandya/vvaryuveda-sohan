import React, { useMemo, useState } from 'react';
import { SearchIcon, XIcon } from 'lucide-react';
import { PageHero } from '../../components/ui/PageHero';
import { Reveal } from '../../components/ui/Reveal';
import { ArticleCard } from '../../components/journal/ArticleCard';
import { articles, journalCategories } from '../../data/articles';
import { useSEO } from '../../hooks/useSEO';
import type { JournalCategory } from '../../types/content';

export function Journal() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'All' | JournalCategory>('All');

  useSEO({
    title: 'VRIKSHA VAIDYA AYURVEDA Journal — Ayurveda, Ingredients & Consumer Education',
    description:
    'Educational articles on Ayurveda, botanical ingredients, nutraceuticals and responsible consumer choices from the VRIKSHA VAIDYA AYURVEDA Wellness Journal.',
    path: '/journal'
  });

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (a) => (cat === 'All' || a.category === cat) && (!q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q))
    );
  }, [query, cat]);

  const showFeature = cat === 'All' && !query && results.length > 0;
  const [feature, ...rest] = results;
  const list = showFeature ? rest : results;

  return (
    <>
      <PageHero
        eyebrow="Ayurveda Knowledge Centre"
        title="VRIKSHA VAIDYA AYURVEDA Wellness Journal"
        crumbs={[{ label: 'Wellness Journal' }]}
        intro="Thoughtful, responsible reading on Ayurveda, botanical ingredients, nutraceuticals and how to make informed everyday choices." />
      

      <section className="bg-ivory pb-28" aria-label="Articles">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <div className="flex flex-col gap-4 border-y border-charcoal/10 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by category" className="no-scrollbar flex gap-2 overflow-x-auto">
              {(['All', ...journalCategories] as ('All' | JournalCategory)[]).map((c) =>
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-5 text-[13px] font-medium transition-[background-color,border-color,color] duration-150 ${
                cat === c ? 'border-forest bg-forest text-ivory' : 'border-charcoal/15 text-charcoal/80 hover:border-forest/50'}`
                }>
                
                  {c}
                </button>
              )}
            </div>
            <label className="relative block w-full lg:max-w-xs">
              <span className="sr-only">Search articles</span>
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/45" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the journal"
                className="w-full rounded-full border border-charcoal/15 bg-white/60 py-3 pl-11 pr-11 text-[15px] placeholder:text-charcoal/45 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20" />
              
              {query &&
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-charcoal/55 hover:text-forest">
                  <XIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              }
            </label>
          </div>

          <p className="mt-6 text-[13px] text-charcoal/60" aria-live="polite">
            {results.length} {results.length === 1 ? 'article' : 'articles'}
          </p>

          {showFeature && feature &&
          <Reveal className="mt-8 border-b border-charcoal/10 pb-16">
              <ArticleCard article={feature} featured />
            </Reveal>
          }

          {list.length > 0 ?
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((a, i) =>
            <Reveal key={a.slug} delay={i % 3 * 0.04}>
                  <ArticleCard article={a} />
                </Reveal>
            )}
            </div> :

          !showFeature &&
          <div className="mt-10 rounded-md border border-dashed border-charcoal/20 p-12 text-center">
                <p className="font-serif text-2xl text-forest">No articles match your search.</p>
                <button
              type="button"
              onClick={() => {
                setQuery('');
                setCat('All');
              }}
              className="mt-4 min-h-[44px] text-[12px] font-semibold uppercase tracking-[0.16em] text-forest underline decoration-gold underline-offset-4">
              
                  Clear filters
                </button>
              </div>

          }
        </div>
      </section>
    </>);

}