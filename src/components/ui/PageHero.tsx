import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';
import { Reveal } from './Reveal';

type Crumb = {label: string;to?: string;};

type PageHeroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, intro, image, imageAlt = '', crumbs, children }: PageHeroProps) {
  return (
    <section className="relative bg-ivory pt-32 md:pt-40 pb-14 md:pb-20">
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
        {crumbs &&
        <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-charcoal/60">
              <li>
                <Link to="/" className="hover:text-forest">
                  Home
                </Link>
              </li>
              {crumbs.map((c) =>
            <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRightIcon className="h-3 w-3" aria-hidden="true" />
                  {c.to ?
              <Link to={c.to} className="hover:text-forest">
                      {c.label}
                    </Link> :

              <span aria-current="page" className="text-charcoal/80">
                      {c.label}
                    </span>
              }
                </li>
            )}
            </ol>
          </nav>
        }
        <div className={`grid gap-10 lg:gap-16 ${image ? 'lg:grid-cols-12 items-end' : ''}`}>
          <Reveal className={image ? 'lg:col-span-7' : 'max-w-4xl'}>
            {eyebrow &&
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                {eyebrow}
              </p>
            }
            <h1 className="font-serif text-[2.75rem] leading-[1.02] md:text-6xl lg:text-7xl font-medium text-forest tracking-[-0.015em]">
              {title}
            </h1>
            {intro && <div className="mt-7 max-w-2xl text-base md:text-lg leading-relaxed text-charcoal/75">{intro}</div>}
            {children && <div className="mt-9">{children}</div>}
          </Reveal>
          {image &&
          <Reveal className="lg:col-span-5" delay={0.06}>
              <div className="overflow-hidden rounded-sm">
                <img src={image} alt={imageAlt} className="aspect-[4/3] lg:aspect-[4/5] w-full object-cover" />
              </div>
            </Reveal>
          }
        </div>
      </div>
    </section>);

}