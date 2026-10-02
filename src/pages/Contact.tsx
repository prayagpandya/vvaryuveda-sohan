import React from 'react';
import { MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { PlaceholderTag } from '../components/ui/PlaceholderTag';
import { ContactForm } from '../components/forms/ContactForm';
import { Logo } from '../components/Logo';
import { siteConfig } from '../data/siteConfig';
import { mailtoHref, telHref, whatsappUrl } from '../utils/contact';
import { useSEO } from '../hooks/useSEO';

export function Contact() {
  useSEO({
    title: 'Contact Us — Talk To Our Team',
    description: 'Contact Vrukshya Vaidya Ayurveda, Indiranagar, Nashik. Enquire about products, manufacturing, private label or B2B partnerships.',
    path: '/contact',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      image: siteConfig.logoUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '7071 - Roontha Shopping Hub, Near Mumbai Agra Highway, Indiranagar',
        addressLocality: siteConfig.address.locality,
        addressRegion: siteConfig.address.region,
        addressCountry: siteConfig.address.country
      }
    }
  });

  const channels = [
  {
    icon: MessageCircleIcon,
    label: 'WhatsApp',
    value: 'Chat with our team',
    href: whatsappUrl(),
    external: true,
    placeholder: siteConfig.whatsapp.isPlaceholder
  },
  { icon: PhoneIcon, label: 'Call', value: siteConfig.phone.display, href: telHref(), external: false, placeholder: siteConfig.phone.isPlaceholder },
  { icon: MailIcon, label: 'Email', value: siteConfig.email.display, href: mailtoHref(), external: false, placeholder: siteConfig.email.isPlaceholder }];


  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk To Our Team"
        crumbs={[{ label: 'Contact' }]}
        intro="Questions about our products, ingredients, manufacturing or partnerships? We'd be glad to hear from you." />
      

      <section className="bg-ivory pb-24" aria-label="Contact options">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <ul className="grid gap-px border border-charcoal/10 bg-charcoal/10 md:grid-cols-3">
            {channels.map((c) =>
            <li key={c.label} className="bg-ivory">
                <a
                href={c.href}
                {...c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}}
                className="group flex h-full items-start gap-5 p-7 md:p-9 transition-colors duration-200 hover:bg-white/70">
                
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-ivory transition-transform duration-200 group-hover:scale-105">
                    <c.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">{c.label}</span>
                    <span className="mt-1.5 block font-serif text-2xl text-forest break-words">{c.value}</span>
                    {c.placeholder && <PlaceholderTag className="mt-2" />}
                  </span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className="bg-beige/50 py-24 md:py-28" aria-labelledby="contact-form-heading">
        <div className="mx-auto grid max-w-site gap-14 px-5 md:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 id="contact-form-heading" className="font-serif text-4xl md:text-5xl text-forest leading-[1.05]">
                Send us a message
              </h2>
              <div className="mt-10 rounded-md bg-ivory p-6">
                <Logo variant="card" className="rounded-sm" />
              </div>
              <div className="mt-8 flex items-start gap-4">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <address className="not-italic font-serif text-2xl leading-snug text-forest">
                  {siteConfig.address.lines.map((l) =>
                  <span key={l} className="block">
                      {l}
                    </span>
                  )}
                </address>
              </div>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7 rounded-md bg-ivory p-6 md:p-10" delay={0.05}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20" aria-labelledby="map-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <h2 id="map-heading" className="sr-only">
            Location map
          </h2>
          {siteConfig.mapEmbedUrl ?
          <iframe
            title="Vrukshya Vaidya Ayurveda location"
            src={siteConfig.mapEmbedUrl}
            className="h-[420px] w-full rounded-sm border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade" /> :


          <div className="relative flex h-[360px] md:h-[420px] flex-col items-center justify-center overflow-hidden rounded-sm border border-dashed border-gold/60 bg-beige/40 text-center">
              <svg className="absolute inset-0 h-full w-full opacity-[0.18]" aria-hidden="true">
                <defs>
                  <pattern id="map-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                    <path d="M48 0H0V48" fill="none" stroke="#0F3B5F" strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#map-grid)" />
              </svg>
              <MapPinIcon className="relative h-8 w-8 text-forest" aria-hidden="true" />
              <p className="relative mt-4 font-serif text-2xl text-forest">Indiranagar, Nashik</p>
              <p className="relative mt-2 max-w-sm px-6 text-[13px] text-charcoal/65">Google Maps embed placeholder — add the embed URL in site configuration.</p>
              <PlaceholderTag className="relative mt-4" />
            </div>
          }
        </div>
      </section>
    </>);

}