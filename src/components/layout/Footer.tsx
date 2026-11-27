import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../Logo';
import { siteConfig } from '../../data/siteConfig';
import { googleMapsUrl, mailtoHref, telHref, whatsappUrl } from '../../utils/contact';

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
  links: [{ label: 'Products Coming Soon', to: '/products' }]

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
            <Link to="/" className="inline-flex items-center gap-4" aria-label="VRIKSHA VAIDYA AYURVEDA — Home">
              <span className="block rounded-md bg-ivory p-2">
                <Logo className="w-16" blend />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-xl font-semibold">VRIKSHA VAIDYA</span>
                <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.42em] text-gold-soft">AYURVEDA</span>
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
            <div className="mt-5 space-y-4 text-[14px] leading-relaxed text-ivory/75">
              {siteConfig.offices.map((office) => (
                <address key={office.label} className="not-italic">
                  <span className="mb-1 block font-semibold text-ivory">{office.label}</span>
                  <span className="block">{office.lines.join(' ')}</span>
                  <a
                    href={googleMapsUrl(office.fullAddress)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-gold-soft underline decoration-gold-soft/60 underline-offset-4 hover:text-ivory"
                  >
                    View on Google Maps
                  </a>
                </address>
              ))}
            </div>
            <ul className="mt-5 space-y-2 text-[14px]">
              {[siteConfig.phone, siteConfig.secondaryPhone].map((phone) => (
                <li key={phone.dial}>
                  <a href={telHref(phone.dial)} className="text-ivory/75 hover:text-ivory">
                    {phone.display}
                  </a>
                </li>
              ))}
              <li className="flex flex-wrap items-center gap-2">
                <a href={mailtoHref()} className="text-ivory/75 hover:text-ivory break-all">
                  {siteConfig.email.display}
                </a>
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
            Information on this website is for general purposes and is not intended to diagnose, treat, cure or prevent any disease. Seek
            appropriate professional advice where applicable.
          </p>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-ivory/70">
              <li><Link to="/legal/privacy-policy" className="hover:text-ivory">Privacy Policy</Link></li>
              <li><Link to="/legal/terms" className="hover:text-ivory">Terms</Link></li>
              <li><Link to="/legal/disclaimer" className="hover:text-ivory">Disclaimer</Link></li>
            </ul>
            <p className="text-[13px] text-ivory/60">© {new Date().getFullYear()} VRIKSHA VAIDYA AYURVEDA. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>);

}