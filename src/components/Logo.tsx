import React from 'react';
import { siteConfig } from '../data/siteConfig';

type LogoProps = {
  variant?: 'mark' | 'card';
  className?: string;
  blend?: boolean;
};

/**
 * Uses the official logo asset. "mark" crops the tree + infinity emblem;
 * "card" shows the full supplied asset including the address.
 */
export function Logo({ variant = 'mark', className = '', blend = false }: LogoProps) {
  if (variant === 'card') {
    return (
      <img
        src={siteConfig.logoUrl}
        alt={`${siteConfig.name} logo with address: ${siteConfig.address.lines.join(' ')}`}
        className={`block w-full h-auto ${className}`} />);


  }

  return (
    <div
      role="img"
      aria-label={`${siteConfig.name} emblem`}
      className={`aspect-[480/500] bg-no-repeat ${blend ? 'mix-blend-multiply' : ''} ${className}`}
      style={{
        backgroundImage: `url(${siteConfig.logoUrl})`,
        backgroundSize: '333% auto',
        backgroundPosition: '49.6% 8.5%'
      }} />);


}