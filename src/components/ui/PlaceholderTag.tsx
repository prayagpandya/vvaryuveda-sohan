import React from 'react';

type PlaceholderTagProps = {
  label?: string;
  tone?: 'dark' | 'light';
  className?: string;
};

/** Marks editable placeholders and portfolio concepts so dummy data is never mistaken for real data. */
export function PlaceholderTag({ label = 'Editable placeholder', tone = 'dark', className = '' }: PlaceholderTagProps) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border border-dashed px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
      tone === 'light' ? 'border-gold-soft/70 text-gold-soft' : 'border-gold/70 text-gold-deep bg-ivory'} ${
      className}`}>
      
      {label}
    </span>);

}