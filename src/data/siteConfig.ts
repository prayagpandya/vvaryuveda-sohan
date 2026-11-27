/**
 * CENTRAL SITE CONFIGURATION — edit this file to update business details site-wide.
 */
import type { Certification } from '../types/content';

const registeredOffice = {
  label: 'Registered Office',
  lines: ['A-101, Doctor House,', 'Near Parimal Garden, Ellis Bridge,', 'Ahmedabad – 380009, Gujarat, India.'],
  fullAddress: 'A-101, Doctor House, Near Parimal Garden, Ellis Bridge, Ahmedabad – 380009, Gujarat, India.',
  streetAddress: 'A-101, Doctor House, Near Parimal Garden, Ellis Bridge',
  locality: 'Ahmedabad',
  region: 'Gujarat',
  postalCode: '380009',
  country: 'IN'
};

const regionalOffice = {
  label: 'Regional Office',
  lines: ['7001, Roongta Shopping Hub,', 'Indira Nagar,', 'Nashik – 422009, Maharashtra, India.'],
  fullAddress: '7001, Roongta Shopping Hub, Indira Nagar, Nashik – 422009, Maharashtra, India.',
  streetAddress: '7001, Roongta Shopping Hub, Indira Nagar',
  locality: 'Nashik',
  region: 'Maharashtra',
  postalCode: '422009',
  country: 'IN'
};

export const siteConfig = {
  name: 'VRIKSHA VAIDYA AYURVEDA',
  shortName: 'VRIKSHA VAIDYA',
  tagline: 'Ancient Wisdom. Modern Wellness.',
  descriptor: 'Ayurvedic Products • Nutraceuticals • Herbal Wellness • Botanical Nutrition',
  // EDITABLE: replace with the live production domain
  siteUrl: 'https://www.vrukshyavaidya.com',
  logoUrl: "/c64b29f5-065b-474c-9b70-70e1a6ba9410.jpg",

  offices: [registeredOffice, regionalOffice],
  address: registeredOffice,
  phone: { display: '+91 9021897241', dial: '+919021897241', isPlaceholder: false },
  secondaryPhone: { display: '+91 8866878783', dial: '+918866878783', isPlaceholder: false },
  email: { display: 'Vrikshavaidyaayurveda@gmail.com', isPlaceholder: false },
  whatsapp: {
    number: '919021897241',
    message:
    'Hello VRIKSHA VAIDYA AYURVEDA, I would like to know more about your products and wellness solutions.',
    isPlaceholder: false
  },

  // EDITABLE: add social profile URLs when available, e.g. { label: 'Instagram', url: '...' }
  social: [] as {label: string;url: string;}[],

  // EDITABLE: only add entries backed by verified certificates/licences
  certifications: [] as Certification[],

  // Referenced in the source document — confirm before presenting publicly
  parentCompany: { name: 'Bionextaa Life Science Pvt. Ltd.', confirmed: false },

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