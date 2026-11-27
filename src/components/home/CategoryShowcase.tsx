import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { Link } from 'react-router-dom';

export function CategoryShowcase() {
  return (
    <section className="bg-ivory py-24 md:py-32" aria-labelledby="categories-heading">
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionHeader
            eyebrow="Our Products"
            title={<span id="categories-heading">A considered range is on its way</span>}
            intro="We’re preparing our product range and will share verified details as products become available."
          />
          <Link
            to="/products"
            className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full border border-forest px-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-ivory"
          >
            Our Products Coming Soon
          </Link>
        </Reveal>
      </div>
    </section>);

}