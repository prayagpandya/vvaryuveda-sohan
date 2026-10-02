import React from 'react';
import { useParams } from 'react-router-dom';
import { PageHero } from '../components/ui/PageHero';
import { PlaceholderTag } from '../components/ui/PlaceholderTag';
import { NotFound } from './NotFound';
import { useSEO } from '../hooks/useSEO';

const legalPages: Record<string, {title: string;sections: {heading: string;text: string;}[];}> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    sections: [
    { heading: 'Information we collect', text: '[LEGAL TEXT TO BE PROVIDED] — e.g. details submitted through contact and enquiry forms.' },
    { heading: 'How we use information', text: '[LEGAL TEXT TO BE PROVIDED] — e.g. to respond to enquiries and manufacturing consultations.' },
    { heading: 'Contact', text: '[LEGAL TEXT TO BE PROVIDED] — privacy contact details.' }]

  },
  terms: {
    title: 'Terms',
    sections: [
    { heading: 'Use of this website', text: '[LEGAL TEXT TO BE PROVIDED].' },
    { heading: 'Intellectual property', text: '[LEGAL TEXT TO BE PROVIDED].' },
    { heading: 'Governing law', text: '[LEGAL TEXT TO BE PROVIDED].' }]

  },
  disclaimer: {
    title: 'Disclaimer',
    sections: [
    {
      heading: 'General information',
      text: 'Content on this website is provided for general information and education. It is not medical advice and is not intended to diagnose, treat, cure or prevent any disease.'
    },
    {
      heading: 'Product concepts',
      text: 'Products shown are portfolio concepts unless stated otherwise. Final product names, ingredients, dosage, category, licence details and claims will be tied to actual formulations and regulatory classification.'
    },
    {
      heading: 'Professional advice',
      text: 'Individuals who are pregnant, breastfeeding, taking medicines, managing a medical condition or considering use for children should seek appropriate professional advice before using any wellness product.'
    }]

  }
};

export function Legal() {
  const { slug } = useParams();
  const page = slug ? legalPages[slug] : undefined;

  useSEO({
    title: page?.title ?? 'Page not found',
    description: page ? `${page.title} — Vrukshya Vaidya Ayurveda.` : 'Page not found.',
    path: `/legal/${slug ?? ''}`
  });

  if (!page) return <NotFound />;

  return (
    <>
      <PageHero title={page.title} crumbs={[{ label: page.title }]}>
        {slug !== 'disclaimer' && <PlaceholderTag label="Legal copy pending" />}
      </PageHero>
      <section className="bg-ivory pb-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          {page.sections.map((s) =>
          <div key={s.heading} className="border-t border-charcoal/10 py-8">
              <h2 className="font-serif text-3xl text-forest">{s.heading}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-charcoal/75">{s.text}</p>
            </div>
          )}
        </div>
      </section>
    </>);

}