import { siteConfig } from '../data/siteConfig';

export function whatsappUrl(message: string = siteConfig.whatsapp.message): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function telHref(phoneNumber = siteConfig.phone.dial): string {
  return `tel:${phoneNumber}`;
}

export function mailtoHref(subject = 'Enquiry — VRIKSHA VAIDYA AYURVEDA'): string {
  return `mailto:${siteConfig.email.display}?subject=${encodeURIComponent(subject)}`;
}

export function googleMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function googleMapsEmbedUrl(address: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}