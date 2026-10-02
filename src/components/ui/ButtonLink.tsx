import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from 'lucide-react';

type Variant = 'primary' | 'outline' | 'light' | 'outline-light' | 'text';

type ButtonLinkProps = {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  external?: boolean;
};

const base =
'group inline-flex items-center justify-center gap-2.5 text-center whitespace-normal sm:whitespace-nowrap py-3 text-[12px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] transition-[background-color,color,border-color,transform] duration-200 ease-premium active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed';

const variants: Record<Variant, string> = {
  primary: 'bg-gradient-to-r from-forest to-forest-900 text-ivory hover:brightness-110 px-7 min-h-[52px] rounded-full shadow-[0_18px_35px_-20px_rgba(15,59,95,0.9)]',
  outline: 'border border-forest/40 bg-white/60 text-forest hover:border-forest hover:bg-forest hover:text-ivory px-7 min-h-[52px] rounded-full shadow-[0_14px_30px_-22px_rgba(15,59,95,0.65)]',
  light: 'bg-ivory text-forest hover:bg-white px-7 min-h-[52px] rounded-full shadow-[0_10px_25px_-18px_rgba(15,59,95,0.4)]',
  'outline-light': 'border border-ivory/40 text-ivory hover:bg-ivory hover:text-forest px-7 min-h-[52px] rounded-full',
  text: 'text-forest hover:text-gold-deep min-h-[44px]'
};

export function ButtonLink({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  arrow = false,
  className = '',
  type = 'button',
  disabled,
  external
}: ButtonLinkProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const content =
  <>
      <span>{children}</span>
      {arrow &&
    <ArrowRightIcon
      className="h-4 w-4 transition-transform duration-200 ease-premium group-hover:translate-x-1"
      aria-hidden="true" />

    }
    </>;


  if (to) {
    return (
      <Link to={to} className={cls}>
        {content}
      </Link>);

  }
  if (href) {
    return (
      <a href={href} className={cls} {...external ? { target: '_blank', rel: 'noopener noreferrer' } : {}}>
        {content}
      </a>);

  }
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {content}
    </button>);

}