import React from 'react';
import { HomeHero } from '../components/home/HomeHero';
import { HomeIntro } from '../components/home/HomeIntro';
import { PhilosophyPillars } from '../components/home/PhilosophyPillars';
import { PositioningJourney } from '../components/home/PositioningJourney';
import { CategoryShowcase } from '../components/home/CategoryShowcase';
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
    'Rooted in traditional Ayurvedic wisdom and developed for contemporary lifestyles, VRIKSHA VAIDYA AYURVEDA brings together Ayurvedic formulations, botanical ingredients and nutraceutical wellness solutions.',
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
        streetAddress: siteConfig.address.streetAddress,
        addressLocality: siteConfig.address.locality,
        addressRegion: siteConfig.address.region,
        postalCode: siteConfig.address.postalCode,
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
      <FarmTeaser />
      <IngredientsPreview />
      <ResponsibleWellness />
      <ManufacturingTeaser />
      <JournalPreview />
      <FinalCTA />
    </>);

}