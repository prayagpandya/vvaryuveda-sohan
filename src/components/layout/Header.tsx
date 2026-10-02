import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MenuIcon } from 'lucide-react';
import { Logo } from '../Logo';
import { MobileMenu } from './MobileMenu';
import { mainNav } from '../../data/content';
import { useScrolled } from '../../hooks/useScrolled';

export function Header() {
  const location = useLocation();
  const atTop = !useScrolled(24);
  // Transparent only over the ivory homepage hero; solid everywhere else for legibility.
  const scrolled = !(atTop && location.pathname === '/');
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleNav = mainNav.filter((item) => item.label !== 'Home' && item.label !== 'Contact');

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-ivory">
        
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ease-premium border-b ${
        scrolled ? 'bg-ivory/95 backdrop-blur-md border-charcoal/10' : 'bg-transparent border-transparent'}`
        }>
        
        <div className={`mx-auto flex max-w-site items-center justify-between gap-6 px-5 md:px-8 lg:px-12 transition-[height] duration-300 ${scrolled ? 'h-[72px]' : 'h-[88px]'}`}>
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Vrukshya Vaidya Ayurveda — Home">
            <Logo className="w-11 md:w-12" blend />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[19px] md:text-[21px] font-semibold text-forest tracking-[0.01em]">Vrukshya Vaidya</span>
              <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.42em] text-gold-deep">Ayurveda</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-[18px]">
              {visibleNav.map((item) =>
              <li key={item.to}>
                  <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                  `relative block whitespace-nowrap py-2 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-200 after:ease-premium ${
                  isActive ? 'text-forest after:scale-x-100' : 'text-charcoal/75 hover:text-forest after:scale-x-0 hover:after:scale-x-100'}`

                  }>
                  
                    {item.label}
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="hidden sm:inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-forest px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors duration-200 hover:bg-forest-900">
              
              Talk To Our Team
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="xl:hidden flex h-11 w-11 items-center justify-center rounded-full text-forest hover:bg-forest/5">
              
              <MenuIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>);

}