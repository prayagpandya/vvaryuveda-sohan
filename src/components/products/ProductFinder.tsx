import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, InfoIcon, RotateCcwIcon } from 'lucide-react';
import { finderOptions } from '../../data/content';
import { categories } from '../../data/categories';
import { products } from '../../data/products';
import { PlaceholderTag } from '../ui/PlaceholderTag';

export function ProductFinder() {
  const [selected, setSelected] = useState<string | null>(null);
  const option = finderOptions.find((o) => o.id === selected);
  const matchedCategories = option ? categories.filter((c) => option.categories.includes(c.slug)) : [];
  const matchedProducts = option ? products.filter((p) => option.products.includes(p.slug)) : [];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <h2 className="font-serif text-[2.4rem] leading-[1.05] md:text-5xl text-forest font-medium">Find Your Product</h2>
        <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.18em] text-charcoal/70" id="finder-question">
          What are you looking for?
        </p>
        <div role="radiogroup" aria-labelledby="finder-question" className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {finderOptions.map((o) => {
            const active = o.id === selected;
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelected(o.id)}
                className={`flex min-h-[52px] items-center justify-between gap-3 rounded-md border px-4 text-left text-[14px] font-medium transition-[background-color,border-color,color] duration-150 ${
                active ? 'border-forest bg-forest text-ivory' : 'border-charcoal/15 bg-white/50 text-charcoal hover:border-forest/50'}`
                }>
                
                <span className="whitespace-nowrap">{o.label}</span>
                <ArrowRightIcon className={`h-4 w-4 shrink-0 transition-opacity duration-150 ${active ? 'opacity-100' : 'opacity-30'}`} aria-hidden="true" />
              </button>);

          })}
        </div>
        <p className="mt-6 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-charcoal/65">
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
          This is a product discovery tool only. It does not diagnose medical conditions or recommend treatment for any disease. For health
          concerns, please consult a qualified healthcare professional.
        </p>
      </div>

      <div className="lg:col-span-7" aria-live="polite">
        <AnimatePresence mode="wait">
          {!option ?
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-md border border-dashed border-charcoal/20 p-10 text-center">
            
              <p className="font-serif text-3xl text-forest">Choose what matters to you</p>
              <p className="mt-3 max-w-sm text-[14px] text-charcoal/65">
                Select an option to see the categories and product concepts that relate to it.
              </p>
            </motion.div> :

          <motion.div
            key={option.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}>
            
              <div className="flex items-center justify-between gap-4">
                <p className="text-[13px] text-charcoal/70">
                  Showing results for <span className="font-semibold text-forest">{option.label}</span>
                </p>
                <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal/60 hover:text-forest">
                
                  <RotateCcwIcon className="h-3.5 w-3.5" aria-hidden="true" /> Reset
                </button>
              </div>

              <h3 className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">Related categories</h3>
              <ul className="mt-3 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {matchedCategories.map((c) =>
              <li key={c.slug}>
                    <Link to={`/products?category=${c.slug}`} className="group flex items-center gap-4 py-4">
                      <img src={c.image} alt="" className="h-14 w-14 shrink-0 rounded-sm object-cover" />
                      <span className="flex-1">
                        <span className="block font-serif text-xl text-forest">{c.name}</span>
                        <span className="block text-[13px] text-charcoal/65">{c.description}</span>
                      </span>
                      <ArrowRightIcon className="h-4 w-4 text-forest transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
              )}
              </ul>

              <h3 className="mt-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">Related product concepts</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {matchedProducts.map((p) =>
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                className="group flex items-center gap-4 rounded-md bg-white/60 p-3 ring-1 ring-charcoal/[0.06] hover:ring-forest/30 transition-[box-shadow] duration-150">
                
                    <img src={p.image} alt="" className="h-16 w-16 shrink-0 rounded-sm object-cover" />
                    <span className="min-w-0">
                      <span className="block font-serif text-lg leading-tight text-forest">{p.name}</span>
                      <span className="mt-1 block text-[12px] text-charcoal/65 truncate">{p.tagline}</span>
                      <PlaceholderTag label="Concept" className="mt-1.5" />
                    </span>
                  </Link>
              )}
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </div>
    </div>);

}