import React from 'react';
import { ExternalLinkIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { ContactForm } from '../components/forms/ContactForm';
import { siteConfig } from '../data/siteConfig';
import { googleMapsEmbedUrl, googleMapsUrl, mailtoHref, telHref, whatsappUrl } from '../utils/contact';
import { useSEO } from '../hooks/useSEO';

export function Contact() {
  useSEO({
    title: 'Contact Us — Talk To Our Team',
    description: 'Contact VRIKSHA VAIDYA AYURVEDA at our registered office in Ahmedabad or regional office in Nashik.',
    path: '/contact',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      image: siteConfig.logoUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.address.streetAddress,
        addressLocality: siteConfig.address.locality,
        addressRegion: siteConfig.address.region,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.country
      }
    }
  });

  const channels = [
    ...[siteConfig.phone, siteConfig.secondaryPhone].map((phone) => ({
      icon: PhoneIcon,
      label: 'Call',
      value: phone.display,
      href: telHref(phone.dial),
      external: false
    })),
    {
      icon: MailIcon,
      label: 'Email',
      value: siteConfig.email.display,
      href: mailtoHref(),
      external: false
    },
    {
      icon: MessageCircleIcon,
      label: 'WhatsApp',
      value: 'Chat with our team',
      href: whatsappUrl(),
      external: true
    }
  ];


  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk To Our Team"
        crumbs={[{ label: 'Contact' }]}
        intro="Questions about our products, ingredients, manufacturing or partnerships? We'd be glad to hear from you." />

      <section className="bg-ivory pb-24" aria-label="Contact options">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <ul className="grid gap-px border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c) =>
            <li key={`${c.label}-${c.value}`} className="bg-ivory">
                <a
                href={c.href}
                {...c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}}
                className="group flex h-full items-start gap-5 p-7 md:p-9 transition-colors duration-200 hover:bg-white/70">
                
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-ivory transition-transform duration-200 group-hover:scale-105">
                    <c.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">{c.label}</span>
                    <span className={`mt-1.5 block font-serif text-2xl text-forest ${c.label === 'Email' ? 'break-all' : 'break-words'}`}>{c.value}</span>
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
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-charcoal/70">
                Reach us by phone or email, or use the enquiry form and our team will be in touch.
              </p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7 rounded-md bg-ivory p-6 md:p-10" delay={0.05}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28" aria-labelledby="map-heading">
        <div className="mx-auto max-w-site px-5 md:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-deep">Find us</p>
            <h2 id="map-heading" className="mt-3 font-serif text-4xl md:text-5xl text-forest">Our offices</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {siteConfig.offices.map((office) => (
              <article key={office.label} className="overflow-hidden rounded-md border border-charcoal/10 bg-white/70">
                <iframe
                  title={`${office.label} map`}
                  src={googleMapsEmbedUrl(office.fullAddress)}
                  className="h-72 w-full border-0 md:h-80"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="p-6 md:p-8">
                  <div className="flex items-start gap-4">
                    <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <div className="min-w-0">
                      <h3 className="font-serif text-2xl text-forest">{office.label}</h3>
                      <address className="mt-2 not-italic text-[14px] leading-relaxed text-charcoal/70">
                        {office.lines.join(' ')}
                      </address>
                      <a
                        href={googleMapsUrl(office.fullAddress)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-forest underline decoration-gold underline-offset-4"
                      >
                        Open in Google Maps <ExternalLinkIcon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>);

}