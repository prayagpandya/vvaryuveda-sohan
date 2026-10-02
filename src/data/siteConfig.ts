/**
 * CENTRAL SITE CONFIGURATION — edit this file to update business details site-wide.
 * Values flagged `isPlaceholder: true` are NOT real and must be replaced before launch.
 */
import type { Certification } from '../types/content';

export const siteConfig = {
  name: 'Vrukshya Vaidya Ayurveda',
  shortName: 'Vrukshya Vaidya',
  tagline: 'Ancient Wisdom. Modern Wellness.',
  descriptor: 'Ayurvedic Products • Nutraceuticals • Herbal Wellness • Botanical Nutrition',
  // EDITABLE: replace with the live production domain
  siteUrl: 'https://www.vrukshyavaidya.com',
  logoUrl: "/c64b29f5-065b-474c-9b70-70e1a6ba9410.jpg",


  // Address taken from the supplied logo/address asset
  address: {
    lines: ['7071 - Roontha Shopping Hub,', 'Near Mumbai Agra Highway,', 'Indiranagar, Nashik'],
    locality: 'Nashik',
    region: 'Maharashtra',
    country: 'IN'
  },

  // EDITABLE PLACEHOLDERS — not real contact details
  phone: { display: '+91 XXXXX XXXXX', dial: '+91XXXXXXXXXX', isPlaceholder: true },
  email: { display: 'hello@vrukshyavaidya.com', isPlaceholder: true },
  whatsapp: {
    number: '91XXXXXXXXXX',
    message:
    'Hello Vrukshya Vaidya Ayurveda, I would like to know more about your products and wellness solutions.',
    isPlaceholder: true
  },

  // EDITABLE: add social profile URLs when available, e.g. { label: 'Instagram', url: '...' }
  social: [] as {label: string;url: string;}[],

  // EDITABLE: only add entries backed by verified certificates/licences
  certifications: [] as Certification[],

  // Referenced in the source document — confirm before presenting publicly
  parentCompany: { name: 'Bionextaa Life Science Pvt. Ltd.', confirmed: false },

  // EDITABLE: Google Maps embed URL (leave empty to show placeholder)
  mapEmbedUrl: '',

  api: {
    manufacturingInquiry: 'https://example.com/api/manufacturing-inquiry',
    contact: 'https://example.com/api/contact',
    /**
     * While true, submissions are simulated locally (success after a short delay).
     * Use an email containing "fail@" to preview the error state.
     * Set to false once real endpoints are connected.
     */
    simulateSubmissions: true
  }
};