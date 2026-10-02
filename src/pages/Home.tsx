import React from 'react';
import { HomeHero } from '../components/home/HomeHero';
import { HomeIntro } from '../components/home/HomeIntro';
import { PhilosophyPillars } from '../components/home/PhilosophyPillars';
import { PositioningJourney } from '../components/home/PositioningJourney';
import { CategoryShowcase } from '../components/home/CategoryShowcase';
import { FeaturedConcepts } from '../components/home/FeaturedConcepts';
import { ProductFinder } from '../components/products/ProductFinder';
import { IngredientsPreview } from '../components/home/IngredientsPreview';
import { FarmTeaser } from '../components/home/FarmTeaser';
import { ResponsibleWellness } from '../components/home/ResponsibleWellness';
import { ManufacturingTeaser } from '../components/home/ManufacturingTeaser';
import { JournalPreview } from '../components/home/JournalPreview';
import { FinalCTA } from '../components/home/FinalCTA';
import { useSEO } from '../hooks/useSEO';
import { siteConfig } from '../data/siteConfig';

export function Home() {
  useSEO({
    title: `${siteConfig.name} | Ancient Wisdom. Modern Wellness.`,
    description:
    'Rooted in traditional Ayurvedic wisdom and developed for contemporary lifestyles, Vrukshya Vaidya Ayurveda brings together Ayurvedic formulations, botanical ingredients and nutraceutical wellness solutions.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteConfig.name,
      slogan: siteConfig.tagline,
      url: siteConfig.siteUrl,
      logo: siteConfig.logoUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '7071 - Roontha Shopping Hub, Near Mumbai Agra Highway, Indiranagar',
        addressLocality: siteConfig.address.locality,
        addressRegion: siteConfig.address.region,
        addressCountry: siteConfig.address.country
      }
    }
  });

  return (
    <>
      <HomeHero />
      <HomeIntro />
      <PhilosophyPillars />
      <PositioningJourney />
      <CategoryShowcase />
      <FeaturedConcepts />
      <section className="bg-ivory py-24 md:py-32" aria-label="Find your product">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <ProductFinder />
        </div>
      </section>
      <FarmTeaser />
      <IngredientsPreview />
      <ResponsibleWellness />
      <ManufacturingTeaser />
      <JournalPreview />
      <FinalCTA />
    </>);

}