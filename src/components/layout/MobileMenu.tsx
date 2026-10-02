import React, { useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { XIcon } from 'lucide-react';
import { mainNav } from '../../data/content';
import { siteConfig } from '../../data/siteConfig';
import { whatsappUrl } from '../../utils/contact';

type MobileMenuProps = {open: boolean;onClose: () => void;};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const visibleNav = mainNav.filter((item) => item.label !== 'Home' && item.label !== 'Contact');

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open &&
      <motion.div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="fixed inset-0 z-[55] xl:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}>
        
          <div className="absolute inset-0 bg-charcoal/40" onClick={onClose} aria-hidden="true" />
          <motion.div
          className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}>
          
            <div className="flex h-[72px] items-center justify-between px-6 border-b border-charcoal/10">
              <span className="font-serif text-xl text-forest">Menu</span>
              <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full text-forest hover:bg-forest/5">
              
                <XIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
              <ul className="divide-y divide-charcoal/10">
                {visibleNav.map((item) =>
              <li key={item.to}>
                    <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                  `flex min-h-[56px] items-center font-serif text-[1.65rem] ${isActive ? 'text-gold-deep' : 'text-forest'}`
                  }>
                  
                      {item.label}
                    </NavLink>
                  </li>
              )}
              </ul>
            </nav>
            <div className="border-t border-charcoal/10 p-6 space-y-3">
              <Link
              to="/contact"
              className="flex min-h-[52px] items-center justify-center rounded-full bg-forest text-[12px] font-semibold uppercase tracking-[0.16em] text-ivory">
              
                Talk To Our Team
              </Link>
              <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[52px] items-center justify-center rounded-full border border-forest/30 text-[12px] font-semibold uppercase tracking-[0.16em] text-forest">
              
                WhatsApp Us
              </a>
              <p className="pt-2 text-center text-[12px] text-charcoal/60">{siteConfig.tagline}</p>
            </div>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}