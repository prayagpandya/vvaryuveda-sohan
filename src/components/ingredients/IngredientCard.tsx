import React from 'react';
import { Link } from 'react-router-dom';
import type { Ingredient } from '../../types/content';

type IngredientCardProps = {ingredient: Ingredient;};

export function IngredientCard({ ingredient }: IngredientCardProps) {
  return (
    <Link to={`/ingredients/${ingredient.slug}`} className="group flex h-full flex-col">
      <div className="relative overflow-hidden rounded-sm bg-beige">
        <img
          src={ingredient.image}
          alt={`${ingredient.name} (${ingredient.botanicalName})`}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-300 ease-premium group-hover:scale-[1.05]" />
        
        <span className="absolute bottom-3 left-3 rounded-full bg-ivory/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-forest">
          {ingredient.partGroup}
        </span>
      </div>
      <h3 className="mt-4 font-serif text-2xl text-forest leading-tight transition-colors duration-150 group-hover:text-gold-deep">{ingredient.name}</h3>
      <p className="mt-0.5 font-serif italic text-[15px] text-charcoal/65">{ingredient.botanicalName}</p>
    </Link>);

}