import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../Logo';
import { PlaceholderTag } from '../ui/PlaceholderTag';
import { siteConfig } from '../../data/siteConfig';
import { mailtoHref, telHref, whatsappUrl } from '../../utils/contact';

const columns = [
{
  title: 'Company',
  links: [
  { label: 'About', to: '/about' },
  { label: 'Philosophy', to: '/about#philosophy' },
  { label: 'Quality', to: '/quality' },
  { label: 'Farm to Formula', to: '/farm-to-formula' },
  { label: 'Sustainability', to: '/sustainability' }]

},
{
  title: 'Products',
  links: [
  { label: 'Ayurvedic Products', to: '/products?category=ayurvedic' },
  { label: 'Nutraceuticals', to: '/products?category=nutraceuticals' },
  { label: 'Herbal Wellness', to: '/products?category=herbal' },
  { label: "Women's Wellness", to: '/products?category=womens' },
  { label: "Men's Wellness", to: '/products?category=mens' }]

},
{
  title: 'B2B',
  links: [
  { label: 'Manufacturing', to: '/manufacturing' },
  { label: 'Private Label', to: '/private-label' },
  { label: 'Formulation', to: '/manufacturing#services' },
  { label: 'Packaging', to: '/manufacturing#services' },
  { label: 'B2B Partnerships', to: '/b2b' }]

},
{
  title: 'Resources',
  links: [
  { label: 'Wellness Journal', to: '/journal' },
  { label: 'Ingredients', to: '/ingredients' },
  { label: 'Ayurveda vs Nutraceutical', to: '/ayurveda-vs-nutraceutical' }]

}];


export function Footer() {
  return (
    <footer className="bg-forest-900 text-ivory" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12 pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link to="/" className="inline-flex items-center gap-4" aria-label="Vrukshya Vaidya Ayurveda — Home">
              <span className="block rounded-md bg-ivory p-2">
                <Logo className="w-16" blend />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-2xl font-semibold">Vrukshya Vaidya</span>
                <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.42em] text-gold-soft">Ayurveda</span>
              </span>
            </Link>
            <p className="mt-6 font-serif text-2xl italic text-ivory/90">{siteConfig.tagline}</p>
            <p className="mt-3 text-[13px] leading-relaxed text-ivory/60 max-w-xs">Like a tree, true wellness grows from strong roots.</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-6">
            {columns.map((col) =>
            <div key={col.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">{col.title}</h3>
                <ul className="mt-5 space-y-1">
                  {col.links.map((l) =>
                <li key={l.label}>
                      <Link to={l.to} className="inline-flex min-h-[36px] items-center text-[14px] text-ivory/75 hover:text-ivory transition-colors duration-150">
                        {l.label}
                      </Link>
                    </li>
                )}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">Contact</h3>
            <address className="mt-5 not-italic text-[14px] leading-relaxed text-ivory/75">
              {siteConfig.address.lines.map((l) =>
              <span key={l} className="block">
                  {l}
                </span>
              )}
            </address>
            <ul className="mt-5 space-y-2 text-[14px]">
              <li className="flex flex-wrap items-center gap-2">
                <a href={telHref()} className="text-ivory/75 hover:text-ivory">
                  {siteConfig.phone.display}
                </a>
                {siteConfig.phone.isPlaceholder && <PlaceholderTag tone="light" label="Placeholder" />}
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <a href={mailtoHref()} className="text-ivory/75 hover:text-ivory break-all">
                  {siteConfig.email.display}
                </a>
                {siteConfig.email.isPlaceholder && <PlaceholderTag tone="light" label="Placeholder" />}
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="text-ivory/75 hover:text-ivory underline decoration-gold-soft/60 underline-offset-4">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-ivory/15 pt-8">
          <p className="max-w-4xl text-[12px] leading-relaxed text-ivory/55">
            Products and product concepts shown on this website are presented for information. They are not intended to diagnose, treat, cure or
            prevent any disease. Use according to label directions and seek appropriate professional advice where applicable.
          </p>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ivory/70">
              <li><Link to="/legal/privacy-policy" className="hover:text-ivory">Privacy Policy</Link></li>
              <li><Link to="/legal/terms" className="hover:text-ivory">Terms</Link></li>
              <li><Link to="/legal/disclaimer" className="hover:text-ivory">Disclaimer</Link></li>
            </ul>
            <p className="text-[13px] text-ivory/60">© {new Date().getFullYear()} Vrukshya Vaidya Ayurveda. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>);

}