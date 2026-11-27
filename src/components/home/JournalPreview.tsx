import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/ButtonLink';
import { ArticleCard } from '../journal/ArticleCard';
import { articles } from '../../data/articles';

export function JournalPreview() {
  const picks = [articles[0], articles[5], articles[11]];
  return (
    <section className="bg-ivory py-24 md:py-32" aria-labelledby="journal-preview-heading">
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="VRIKSHA VAIDYA AYURVEDA Journal" title={<span id="journal-preview-heading">Knowledge, Thoughtfully Shared</span>} />
          <Reveal className="shrink-0">
            <ButtonLink to="/journal" variant="outline" arrow>
              Read the Journal
            </ButtonLink>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <ArticleCard article={picks[0]} featured />
          </Reveal>
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:col-span-6">
            {picks.slice(1).map((a, i) =>
            <Reveal key={a.slug} delay={0.05 * (i + 1)}>
                <ArticleCard article={a} />
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>);

}