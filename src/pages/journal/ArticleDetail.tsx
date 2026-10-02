import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeftIcon } from 'lucide-react';
import { Reveal } from '../../components/ui/Reveal';
import { ArticleCard } from '../../components/journal/ArticleCard';
import { NotFound } from '../NotFound';
import { articles } from '../../data/articles';
import { useSEO } from '../../hooks/useSEO';

export function ArticleDetail() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  useSEO({
    title: article ? `${article.title} | Wellness Journal` : 'Article not found',
    description: article?.excerpt ?? 'The requested article could not be found.',
    path: `/journal/${slug ?? ''}`,
    image: article?.image,
    type: 'article',
    jsonLd: article ?
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      image: article.image,
      articleSection: article.category,
      publisher: { '@type': 'Organization', name: 'Vrukshya Vaidya Ayurveda' }
    } :
    undefined
  });

  if (!article) return <NotFound />;

  const related = [
  ...articles.filter((a) => a.category === article.category && a.slug !== article.slug),
  ...articles.filter((a) => a.category !== article.category)].
  slice(0, 3);

  return (
    <>
      <article className="bg-ivory pt-28 md:pt-36 pb-24" aria-labelledby="article-heading">
        <header className="mx-auto max-w-3xl px-5 md:px-8">
          <Link to="/journal" className="inline-flex min-h-[44px] items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-charcoal/65 hover:text-forest">
            <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" /> Wellness Journal
          </Link>
          <p className="mt-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
            {article.category}
            <span className="h-px w-4 bg-gold/60" aria-hidden="true" />
            <span className="text-charcoal/55">{article.readTime} min read</span>
          </p>
          <h1 id="article-heading" className="mt-5 font-serif text-[2.75rem] leading-[1.03] md:text-6xl font-medium text-forest">
            {article.title}
          </h1>
          <p className="mt-6 font-serif text-2xl italic text-charcoal/75">{article.excerpt}</p>
        </header>

        <Reveal className="mx-auto mt-12 max-w-5xl px-5 md:px-8">
          <img src={article.image} alt="" className="aspect-[16/9] w-full rounded-sm object-cover" />
        </Reveal>

        <div className="mx-auto mt-14 max-w-2xl px-5 md:px-8">
          {article.sections.map((s) =>
          <section key={s.heading} className="mb-12">
              <h2 className="font-serif text-3xl text-forest">{s.heading}</h2>
              {s.paragraphs.map((p) =>
            <p key={p.slice(0, 32)} className="mt-5 text-[18px] leading-[1.75] text-charcoal/80">
                  {p}
                </p>
            )}
            </section>
          )}
          <aside className="border-t border-charcoal/10 pt-6 text-[13px] leading-relaxed text-charcoal/60">
            This article is provided for general educational purposes and is not medical advice. For health concerns, please consult a
            qualified healthcare professional.
          </aside>
        </div>
      </article>

      <section className="bg-beige/50 py-20 md:py-24" aria-labelledby="related-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <h2 id="related-heading" className="font-serif text-4xl text-forest">Related Articles</h2>
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) =>
            <ArticleCard key={a.slug} article={a} />
            )}
          </div>
        </div>
      </section>
    </>);

}