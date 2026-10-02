import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckIcon, InfoIcon } from 'lucide-react';
import { PageHero } from '../../components/ui/PageHero';
import { Reveal } from '../../components/ui/Reveal';
import { PlaceholderTag } from '../../components/ui/PlaceholderTag';
import { ButtonLink } from '../../components/ui/ButtonLink';
import { Accordion } from '../../components/ui/Accordion';
import { IngredientCard } from '../../components/ingredients/IngredientCard';
import { ProductConceptCard } from '../../components/products/ProductConceptCard';
import { NotFound } from '../NotFound';
import { products, whyChoose } from '../../data/products';
import { ingredients } from '../../data/ingredients';
import { qualityPriorities } from '../../data/content';
import { useSEO } from '../../hooks/useSEO';
import { whatsappUrl } from '../../utils/contact';

function SectionTitle({ children, id }: {children: React.ReactNode;id: string;}) {
  return (
    <h2 id={id} className="font-serif text-3xl md:text-[2.6rem] leading-tight text-forest">
      {children}
    </h2>);

}

export function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  useSEO({
    title: product ? `${product.name} | ${product.categoryLabel}` : 'Product not found',
    description: product ?
    `Discover ${product.name}, a thoughtfully formulated wellness product concept. Explore ingredients, usage, formulation and product information.` :
    'The requested product could not be found.',
    path: `/products/${slug ?? ''}`,
    image: product?.image,
    type: 'product',
    jsonLd: product ?
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.image,
      brand: { '@type': 'Brand', name: 'Vrukshya Vaidya Ayurveda' }
    } :
    undefined
  });

  useEffect(() => {
    document.body.classList.add('has-sticky-cta');
    return () => document.body.classList.remove('has-sticky-cta');
  }, []);

  if (!product) return <NotFound />;

  const related = ingredients.filter((i) => product.relatedIngredients.includes(i.slug));
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  const faqs = [
  {
    question: `Is ${product.name} available to purchase?`,
    answer: 'This is a portfolio concept. Availability, final formulation and regulatory category will be confirmed before launch.'
  },
  {
    question: 'What is the regulatory category of this product?',
    answer:
    'The final product page will clearly identify whether it is an Ayurvedic medicine/proprietary Ayurvedic product or falls under a food/nutraceutical category: [REGULATORY CATEGORY].'
  },
  {
    question: 'How should I use this product?',
    answer: 'Use according to the label directions. Approved usage: [APPROVED USAGE]. Approved dosage: [APPROVED DOSAGE].'
  },
  {
    question: 'Who should seek advice before use?',
    answer:
    'Individuals who are pregnant, breastfeeding, taking medicines, managing a medical condition or considering use for children should seek appropriate professional advice before use where applicable.'
  }];


  return (
    <>
      <PageHero
        eyebrow={product.categoryLabel}
        title={product.name}
        crumbs={[{ label: 'Products', to: '/products' }, { label: product.name }]}
        image={product.image}
        imageAlt={`${product.name} concept imagery`}
        intro={
        <>
            <p className="font-serif text-2xl md:text-3xl italic text-gold-deep">{product.tagline}</p>
            <p className="mt-5">{product.description}</p>
          </>
        }>
        
        <div className="flex flex-wrap items-center gap-3">
          <PlaceholderTag label="Product Concept" />
          <span className="text-[12px] text-charcoal/60">Regulatory category: [REGULATORY CATEGORY]</span>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/contact" arrow>
            Enquire About This Product
          </ButtonLink>
          <ButtonLink href={whatsappUrl(`Hello Vrukshya Vaidya Ayurveda, I would like to know more about ${product.name}.`)} external variant="outline">
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      <div className="bg-ivory pb-28">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 space-y-24">
          {/* Positioning */}
          <Reveal as="section" className="grid gap-8 border-t border-charcoal/10 pt-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionTitle id="positioning">Wellness Positioning</SectionTitle>
            </div>
            <div className="lg:col-span-8">
              <ul className="space-y-4">
                {product.positioning.map((p) =>
                <li key={p} className="font-serif text-2xl md:text-3xl leading-snug text-forest">
                    {p}
                  </li>
                )}
              </ul>
              {product.brandStory &&
              <p className="mt-6 border-l-2 border-gold pl-5 text-[15px] text-charcoal/70">
                  <span className="font-semibold text-forest">Brand story — </span>
                  {product.brandStory}
                </p>
              }
              <p className="mt-6 flex items-start gap-2.5 rounded-md bg-beige/60 p-4 text-[13px] leading-relaxed text-charcoal/70">
                <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                {product.complianceNote}
              </p>
            </div>
          </Reveal>

          {/* Key ingredients */}
          <Reveal as="section" className="grid gap-8 border-t border-charcoal/10 pt-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionTitle id="key-ingredients">Key Ingredients</SectionTitle>
            </div>
            <div className="lg:col-span-8">
              <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
                {product.keyIngredients.map((ing) =>
                <li key={ing.name} className="grid gap-1 py-5 sm:grid-cols-[minmax(0,260px)_1fr] sm:gap-8">
                    <p className="font-serif text-xl text-forest">{ing.name}</p>
                    <p className="text-[15px] text-charcoal/70">{ing.role}</p>
                  </li>
                )}
              </ul>
              {product.listItems &&
              <div className="mt-8">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">{product.listItems.title}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {product.listItems.items.map((i) =>
                  <li key={i} className="rounded-full border border-charcoal/15 bg-white/50 px-4 py-2 text-[13px] text-charcoal/80">
                        {i}
                      </li>
                  )}
                  </ul>
                </div>
              }
            </div>
          </Reveal>

          {/* Why choose */}
          <Reveal as="section" className="rounded-sm bg-forest p-8 md:p-14 text-ivory">
            <h2 className="font-serif text-3xl md:text-[2.6rem] leading-tight">Why Choose {product.name}?</h2>
            <ul className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {whyChoose.map((w) =>
              <li key={w} className="flex items-start gap-3 border-t border-ivory/15 pt-5">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-gold-soft" aria-hidden="true" />
                  <span className="text-[16px] text-ivory/90">{w}</span>
                </li>
              )}
            </ul>
          </Reveal>

          {/* How to use + Ingredients & nutrition */}
          <div className="grid gap-16 lg:grid-cols-2">
            <Reveal as="section">
              <SectionTitle id="how-to-use">How to Use</SectionTitle>
              <dl className="mt-8 divide-y divide-charcoal/10 border-y border-charcoal/10">
                {[
                ['Suggested use', '[APPROVED DOSAGE]'],
                ['When to use', '[APPROVED USAGE]'],
                ['Duration', '[APPROVED USAGE]'],
                ['Storage', 'Store as directed on the product label.']].
                map(([k, v]) =>
                <div key={k} className="grid grid-cols-[140px_1fr] gap-4 py-4">
                    <dt className="text-[13px] font-semibold uppercase tracking-[0.12em] text-charcoal/60">{k}</dt>
                    <dd className={`text-[15px] ${v.startsWith('[') ? 'font-mono text-[13px] text-gold-deep' : 'text-charcoal/80'}`}>{v}</dd>
                  </div>
                )}
              </dl>
            </Reveal>
            <Reveal as="section" delay={0.05}>
              <SectionTitle id="ingredients-nutrition">Ingredients &amp; Nutrition</SectionTitle>
              <div className="mt-8 rounded-md border border-dashed border-gold/60 bg-white/40 p-6">
                <p className="font-mono text-[13px] text-gold-deep">[FINAL INGREDIENT LIST]</p>
                <p className="mt-3 text-[14px] leading-relaxed text-charcoal/70">
                  Where applicable, this section will provide the ingredient list, quantity per serving, serving size and relevant
                  nutrient/substance information once the formulation is finalised.
                </p>
                <p className="mt-3 font-mono text-[13px] text-gold-deep">[REGULATORY CATEGORY]</p>
              </div>
            </Reveal>
          </div>

          {/* Quality */}
          <Reveal as="section" className="grid gap-8 border-t border-charcoal/10 pt-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionTitle id="quality">Quality &amp; Manufacturing</SectionTitle>
              <Link to="/quality" className="mt-4 inline-flex min-h-[44px] items-center text-[12px] font-semibold uppercase tracking-[0.16em] text-forest underline decoration-gold underline-offset-4">
                Our quality approach
              </Link>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-px bg-charcoal/10 border border-charcoal/10">
              {qualityPriorities.map((q) =>
              <li key={q} className="bg-ivory px-4 py-5 text-[14px] font-medium text-forest">
                  {q}
                </li>
              )}
            </ul>
          </Reveal>

          {/* Precautions */}
          <Reveal as="section" className="grid gap-8 border-t border-charcoal/10 pt-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionTitle id="precautions">Precautions</SectionTitle>
            </div>
            <div className="lg:col-span-8 space-y-4 text-[16px] leading-relaxed text-charcoal/75">
              <p>This product should be used according to the label directions.</p>
              <p>
                Individuals who are pregnant, breastfeeding, taking medicines, managing a medical condition or considering use for children
                should seek appropriate professional advice before use where applicable.
              </p>
              <p className="text-[13px] text-charcoal/60">This product is not intended to diagnose, treat, cure or prevent any disease.</p>
            </div>
          </Reveal>

          {/* FAQ */}
          <Reveal as="section" className="grid gap-8 border-t border-charcoal/10 pt-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionTitle id="faq">Frequently Asked Questions</SectionTitle>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={faqs} />
            </div>
          </Reveal>

          {related.length > 0 &&
          <section aria-labelledby="related-ingredients">
              <SectionTitle id="related-ingredients">Know the Ingredients</SectionTitle>
              <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
                {related.map((i) =>
              <li key={i.slug}>
                    <IngredientCard ingredient={i} />
                  </li>
              )}
              </ul>
            </section>
          }

          <section aria-labelledby="more-concepts">
            <SectionTitle id="more-concepts">More Product Concepts</SectionTitle>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p) =>
              <ProductConceptCard key={p.slug} product={p} compact />
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-charcoal/10 bg-ivory/95 p-3 pr-24 backdrop-blur-md md:hidden">
        <ButtonLink to="/contact" className="w-full">
          Enquire About This Product
        </ButtonLink>
      </div>
    </>);

}