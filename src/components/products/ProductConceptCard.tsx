import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import type { ProductConcept } from '../../types/content';
import { PlaceholderTag } from '../ui/PlaceholderTag';

type ProductConceptCardProps = {product: ProductConcept;compact?: boolean;};

export function ProductConceptCard({ product, compact = false }: ProductConceptCardProps) {
  return (
    <Link to={`/products/${product.slug}`} className="group flex h-full flex-col rounded-sm bg-white/60 ring-1 ring-charcoal/[0.06] transition-[box-shadow] duration-200 hover:shadow-[0_18px_40px_-24px_rgba(23,60,42,0.45)]">
      <div className="relative overflow-hidden rounded-t-sm">
        <img
          src={product.image}
          alt=""
          loading="lazy"
          className={`w-full object-cover transition-transform duration-300 ease-premium group-hover:scale-[1.04] ${compact ? 'aspect-[16/10]' : 'aspect-[4/3]'}`} />
        
        <PlaceholderTag label="Product Concept" className="absolute left-4 top-4" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">{product.categoryLabel}</p>
        <h3 className="mt-2 font-serif text-2xl text-forest leading-tight">{product.name}</h3>
        <p className="mt-1.5 text-[14px] text-charcoal/70">{product.tagline}</p>
        <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
          View concept
          <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-premium group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>);

}