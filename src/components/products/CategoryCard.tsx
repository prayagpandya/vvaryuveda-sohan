import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';
import type { Category } from '../../types/content';

type CategoryCardProps = {category: Category;size?: 'large' | 'small';};

export function CategoryCard({ category, size = 'small' }: CategoryCardProps) {
  const large = size === 'large';
  return (
    <Link
      to={`/products?category=${category.slug}`}
      className="group flex h-full flex-col"
      aria-label={`Explore ${category.name}`}>
      
      <div className="overflow-hidden rounded-sm bg-beige">
        <img
          src={category.image}
          alt=""
          loading="lazy"
          className={`w-full object-cover transition-transform duration-300 ease-premium group-hover:scale-[1.04] ${
          large ? 'aspect-[16/11]' : 'aspect-[4/3]'}`
          } />
        
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className={`font-serif text-forest leading-tight ${large ? 'text-3xl md:text-[2.1rem]' : 'text-2xl'}`}>{category.name}</h3>
        <p className={`mt-2 text-charcoal/70 leading-relaxed ${large ? 'text-base max-w-md' : 'text-[14px]'}`}>{category.description}</p>
        <span className="mt-auto pt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
          Explore
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-premium group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>);

}