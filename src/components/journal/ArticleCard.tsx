import React from 'react';
import { Link } from 'react-router-dom';
import type { Article } from '../../types/content';

type ArticleCardProps = {article: Article;featured?: boolean;};

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  return (
    <Link to={`/journal/${article.slug}`} className="group flex h-full flex-col">
      <div className="overflow-hidden rounded-sm bg-beige">
        <img
          src={article.image}
          alt=""
          loading="lazy"
          className={`w-full object-cover transition-transform duration-300 ease-premium group-hover:scale-[1.04] ${featured ? 'aspect-[16/10]' : 'aspect-[3/2]'}`} />
        
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
          {article.category}
          <span className="h-px w-4 bg-gold/60" aria-hidden="true" />
          <span className="text-charcoal/55">{article.readTime} min read</span>
        </p>
        <h3 className={`mt-3 font-serif text-forest leading-tight group-hover:text-gold-deep transition-colors duration-150 ${featured ? 'text-3xl md:text-4xl' : 'text-[1.6rem]'}`}>
          {article.title}
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-charcoal/70">{article.excerpt}</p>
      </div>
    </Link>);

}