import React from 'react';
import { Logo } from '../components/Logo';
import { ButtonLink } from '../components/ui/ButtonLink';
import { useSEO } from '../hooks/useSEO';

export function NotFound() {
  useSEO({ title: 'Page not found', description: 'The page you are looking for could not be found.', path: '/404' });
  return (
    <section className="flex min-h-[80vh] items-center bg-ivory pt-28 pb-20">
      <div className="mx-auto max-w-xl px-5 text-center">
        <Logo className="mx-auto w-20" blend />
        <h1 className="mt-8 font-serif text-5xl md:text-6xl text-forest">This path has not grown yet.</h1>
        <p className="mt-5 text-charcoal/70">The page you're looking for doesn't exist or may have moved.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/" arrow>
            Back to Home
          </ButtonLink>
          <ButtonLink to="/products" variant="outline">
            Explore Products
          </ButtonLink>
        </div>
      </div>
    </section>);

}