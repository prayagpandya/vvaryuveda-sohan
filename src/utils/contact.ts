import { siteConfig } from '../data/siteConfig';

export function whatsappUrl(message: string = siteConfig.whatsapp.message): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function telHref(): string {
  return `tel:${siteConfig.phone.dial}`;
}

export function mailtoHref(subject = 'Enquiry — Vrukshya Vaidya Ayurveda'): string {
  return `mailto:${siteConfig.email.display}?subject=${encodeURIComponent(subject)}`;
}