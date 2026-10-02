import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeftIcon, ArrowRightIcon, ShieldAlertIcon } from 'lucide-react';
import { Reveal } from '../../components/ui/Reveal';
import { Accordion } from '../../components/ui/Accordion';
import { IngredientCard } from '../../components/ingredients/IngredientCard';
import { NotFound } from '../NotFound';
import { ingredients } from '../../data/ingredients';
import { useSEO } from '../../hooks/useSEO';

export function IngredientDetail() {
  const { slug } = useParams();
  const index = ingredients.findIndex((i) => i.slug === slug);
  const ing = ingredients[index];

  useSEO({
    title: ing ? `${ing.name} (${ing.botanicalName}) | Know Your Ingredients` : 'Ingredient not found',
    description: ing ?
    `${ing.name} (${ing.botanicalName}): plant part used, traditional Ayurvedic context, botanical profile, processing, quality considerations, formats and precautions.` :
    'The requested ingredient could not be found.',
    path: `/ingredients/${slug ?? ''}`,
    image: ing?.image,
    type: 'article',
    jsonLd: ing ?
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${ing.name} — ${ing.botanicalName}`,
      image: ing.image,
      publisher: { '@type': 'Organization', name: 'Vrukshya Vaidya Ayurveda' }
    } :
    undefined
  });

  if (!ing) return <NotFound />;

  const next = ingredients[(index + 1) % ingredients.length];
  const prev = ingredients[(index - 1 + ingredients.length) % ingredients.length];
  const more = ingredients.filter((i) => i.slug !== ing.slug).slice(index % 6, index % 6 + 4);

  const details: [string, string][] = [
  ['Traditional Ayurvedic Context', ing.traditionalContext],
  ['Nutritional / Botanical Profile', ing.profile],
  ['Extraction / Processing', ing.processing],
  ['Quality Considerations', ing.quality]];


  return (
    <>
      <section className="bg-ivory pt-28 md:pt-36" aria-labelledby="ingredient-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-8 text-[12px] text-charcoal/60">
            <Link to="/" className="hover:text-forest">Home</Link> <span aria-hidden="true">/</span>{' '}
            <Link to="/ingredients" className="hover:text-forest">Ingredients</Link> <span aria-hidden="true">/</span>{' '}
            <span aria-current="page" className="text-charcoal/80">{ing.name}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <img src={ing.image} alt={`${ing.name} (${ing.botanicalName})`} className="aspect-[4/5] w-full rounded-sm object-cover lg:sticky lg:top-28" />
            </Reveal>
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">Know Your Ingredient</p>
                <h1 id="ingredient-heading" className="mt-4 font-serif text-6xl md:text-7xl leading-none text-forest">
                  {ing.name}
                </h1>
                <p className="mt-6 font-serif text-2xl italic text-charcoal/80">{ing.summary}</p>
                <dl className="mt-10 grid grid-cols-2 border-y border-charcoal/10">
                  <div className="py-5 pr-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/55">Botanical Name</dt>
                    <dd className="mt-1.5 font-serif italic text-xl text-forest">{ing.botanicalName}</dd>
                  </div>
                  <div className="border-l border-charcoal/10 py-5 pl-5">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal/55">Plant Part Used</dt>
                    <dd className="mt-1.5 font-serif text-xl text-forest">{ing.partUsed}</dd>
                  </div>
                </dl>
              </Reveal>

              <div className="mt-4">
                {details.map(([title, body]) =>
                <Reveal key={title} className="border-b border-charcoal/10 py-8">
                    <h2 className="font-serif text-[1.75rem] text-forest">{title}</h2>
                    <p className="mt-3 text-[16px] leading-relaxed text-charcoal/75">{body}</p>
                  </Reveal>
                )}
                <Reveal className="border-b border-charcoal/10 py-8">
                  <h2 className="font-serif text-[1.75rem] text-forest">Common Product Formats</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {ing.formats.map((f) =>
                    <li key={f} className="rounded-full border border-charcoal/15 bg-white/50 px-4 py-2 text-[13px] text-charcoal/80">
                        {f}
                      </li>
                    )}
                  </ul>
                </Reveal>
                <Reveal className="py-8">
                  <div className="rounded-md bg-beige/70 p-6">
                    <h2 className="flex items-center gap-2.5 font-serif text-[1.75rem] text-forest">
                      <ShieldAlertIcon className="h-5 w-5 text-gold-deep" aria-hidden="true" /> Safety &amp; Precautions
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-charcoal/75">{ing.safety}</p>
                  </div>
                </Reveal>
                <Reveal className="pt-4 pb-10">
                  <h2 className="mb-4 font-serif text-[1.75rem] text-forest">Frequently Asked Questions</h2>
                  <Accordion items={ing.faqs} />
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="More ingredients" className="bg-ivory border-t border-charcoal/10">
        <div className="mx-auto grid max-w-site grid-cols-2 px-5 md:px-8 lg:px-12">
          <Link to={`/ingredients/${prev.slug}`} className="group flex items-center gap-3 py-8 pr-4">
            <ArrowLeftIcon className="h-4 w-4 text-gold-deep transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
            <span>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-charcoal/55">Previous</span>
              <span className="font-serif text-xl md:text-2xl text-forest">{prev.name}</span>
            </span>
          </Link>
          <Link to={`/ingredients/${next.slug}`} className="group flex items-center justify-end gap-3 border-l border-charcoal/10 py-8 pl-4 text-right">
            <span>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-charcoal/55">Next</span>
              <span className="font-serif text-xl md:text-2xl text-forest">{next.name}</span>
            </span>
            <ArrowRightIcon className="h-4 w-4 text-gold-deep transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </nav>

      <section className="bg-beige/50 py-20" aria-labelledby="more-ingredients">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <h2 id="more-ingredients" className="font-serif text-4xl text-forest">Explore More Ingredients</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {more.map((i) =>
            <li key={i.slug}>
                <IngredientCard ingredient={i} />
              </li>
            )}
          </ul>
        </div>
      </section>
    </>);

}