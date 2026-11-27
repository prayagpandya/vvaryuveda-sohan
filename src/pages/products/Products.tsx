import { Link } from 'react-router-dom';
import { PageHero } from '../../components/ui/PageHero';
import { Reveal } from '../../components/ui/Reveal';
import { useSEO } from '../../hooks/useSEO';

export function Products() {
  useSEO({
    title: 'Products Coming Soon',
    description: 'The VRIKSHA VAIDYA AYURVEDA product range is coming soon.',
    path: '/products'
  });

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Our Products Coming Soon"
        crumbs={[{ label: 'Products' }]}
        intro="We’re carefully preparing our range. Please check back soon for updates, or contact our team in the meantime."
      />

      <section className="bg-ivory py-20 md:py-28" aria-labelledby="products-coming-soon">
        <Reveal className="mx-auto max-w-3xl px-5 text-center md:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-deep">Rooted in nature, coming soon</p>
          <h2 id="products-coming-soon" className="mt-4 font-serif text-4xl leading-tight text-forest md:text-5xl">
            Our Products Coming Soon
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-charcoal/70">
            We’re working on sharing verified product information as our range becomes available. For enquiries, please get in touch with our team.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full bg-forest px-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest-900"
          >
            Contact our team
          </Link>
        </Reveal>
      </section>
    </>
  );
}
