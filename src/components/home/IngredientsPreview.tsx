import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/ButtonLink';
import { IngredientCard } from '../ingredients/IngredientCard';
import { ingredients } from '../../data/ingredients';

export function IngredientsPreview() {
  const featured = ingredients.slice(0, 6);
  return (
    <section className="bg-ivory py-24 md:py-32" aria-labelledby="ingredients-heading">
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Know Your Ingredients"
            title={<span id="ingredients-heading">Instead of only selling products, we educate.</span>}
            intro="Botanical name, plant part used, traditional context, quality considerations and precautions — an open library for every key ingredient." />
          
          <Reveal className="shrink-0">
            <ButtonLink to="/ingredients" variant="outline" arrow>
              Ingredient Library
            </ButtonLink>
          </Reveal>
        </div>
        <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          {featured.map((ing, i) =>
          <Reveal as="li" key={ing.slug} delay={i * 0.04}>
              <IngredientCard ingredient={ing} />
            </Reveal>
          )}
        </ul>
      </div>
    </section>);

}