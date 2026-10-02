import type { ProductConcept } from '../types/content';
import { images } from './images';

/**
 * EDITABLE: product concepts from the client brand document (section 10–14).
 * These are PORTFOLIO CONCEPTS — not confirmed products. Replace placeholders in
 * [SQUARE BRACKETS] with approved data only.
 */
export const products: ProductConcept[] = [
{
  slug: 'vrukshya-ashwagandha',
  name: 'Vrukshya Ashwagandha',
  tagline: 'Daily Adaptogenic Wellness',
  description:
  'A contemporary herbal wellness formulation featuring Ashwagandha (Withania somnifera), traditionally associated with vitality and balanced wellbeing.',
  positioning: ['For everyday stress-management and vitality support as part of a balanced lifestyle.'],
  categories: ['herbal', 'ayurvedic', 'daily', 'mens'],
  categoryLabel: 'Herbal Wellness',
  image: images.ashwagandha,
  keyIngredients: [
  { name: 'Ashwagandha (Withania somnifera)', role: 'Traditionally associated with vitality and balanced wellbeing.' },
  { name: '[INGREDIENT 2]', role: 'Traditional / nutritional role — [TO BE CONFIRMED].' },
  { name: '[INGREDIENT 3]', role: 'Traditional / nutritional role — [TO BE CONFIRMED].' }],

  complianceNote:
  'Communicated without wording such as "cures anxiety", "treats depression" or "prevents disease" unless the product\'s regulatory category and approvals specifically permit such claims.',
  relatedIngredients: ['ashwagandha']
},
{
  slug: 'vrukshya-turmeric',
  name: 'Vrukshya Turmeric',
  tagline: "Botanical Wellness From India's Golden Spice",
  description:
  "A turmeric-based wellness formulation inspired by one of India's most recognised traditional botanicals.",
  positioning: [
  'Daily botanical wellness',
  'Antioxidant nutritional support — only where supported and compliant',
  'Traditional wellness formulation'],

  categories: ['herbal', 'daily', 'joint-mobility', 'healthy-ageing'],
  categoryLabel: 'Botanical Wellness',
  image: images.turmeric,
  keyIngredients: [
  { name: 'Turmeric (Curcuma longa)', role: "One of India's most recognised traditional botanicals." },
  { name: '[INGREDIENT 2]', role: 'Traditional / nutritional role — [TO BE CONFIRMED].' }],

  complianceNote:
  'Antioxidant nutritional support is communicated only where supported by evidence and compliant with the applicable category.',
  relatedIngredients: ['turmeric', 'ginger']
},
{
  slug: 'vrukshya-triphala',
  name: 'Vrukshya Triphala',
  tagline: 'Traditional Ayurvedic Botanical Wellness',
  description: 'A formulation inspired by the traditional combination of Amalaki, Haritaki and Bibhitaki.',
  positioning: ['Three classical botanicals. One timeless Ayurvedic tradition.'],
  categories: ['ayurvedic', 'herbal', 'daily'],
  categoryLabel: 'Ayurvedic Products',
  image: images.triphala,
  keyIngredients: [
  { name: 'Amalaki', role: 'One of the three classical fruits of the Triphala tradition.' },
  { name: 'Haritaki', role: 'One of the three classical fruits of the Triphala tradition.' },
  { name: 'Bibhitaki', role: 'One of the three classical fruits of the Triphala tradition.' }],

  brandStory: 'Three classical botanicals. One timeless Ayurvedic tradition.',
  complianceNote:
  'The final product page will clearly identify whether the product is an Ayurvedic medicine/proprietary Ayurvedic product or falls under a food/nutraceutical category, because the regulatory and claims framework differs.',
  relatedIngredients: ['triphala', 'amla']
},
{
  slug: 'vrukshya-gut-wellness',
  name: 'Vrukshya Gut Wellness',
  tagline: 'Everyday Digestive Wellness',
  description: 'A modern botanical/nutritional formulation designed around everyday digestive wellness.',
  positioning: ['Everyday digestive wellness as part of a balanced lifestyle.'],
  categories: ['nutraceuticals', 'daily'],
  categoryLabel: 'Nutraceuticals',
  image: images.daily,
  keyIngredients: [{ name: '[FINAL INGREDIENT LIST]', role: 'Ingredients will be listed once the actual formula is finalised.' }],
  listItems: {
    title: 'Possible ingredient directions, depending on the actual formulation',
    items: ['Prebiotic ingredients', 'Probiotic strains', 'Fibre', 'Botanical ingredients']
  },
  complianceNote: 'Ingredients are not listed until the actual formula is finalised.',
  relatedIngredients: ['ginger', 'triphala']
},
{
  slug: 'vrukshya-womens-wellness',
  name: "Vrukshya Women's Wellness",
  tagline: 'Wellness Designed Around Every Stage of Womanhood',
  description: "A dedicated category for women's nutritional and Ayurvedic wellness needs.",
  positioning: ['Thoughtfully formulated botanical wellness for women.'],
  categories: ['womens', 'healthy-ageing'],
  categoryLabel: "Women's Wellness",
  image: images.womens,
  keyIngredients: [{ name: '[FINAL INGREDIENT LIST]', role: 'To be confirmed per finished product.' }],
  listItems: {
    title: 'Potential portfolio',
    items: [
    "Women's daily nutrition",
    'Iron / micronutrient products',
    'Botanical wellness',
    'Bone nutrition',
    'Healthy ageing',
    'Menstrual wellness',
    'Prenatal/postnatal products, if appropriately formulated and regulated']

  },
  complianceNote: "Women's-health products need especially careful formulation, target-group and claim review.",
  relatedIngredients: ['shatavari', 'amla']
}];


export const whyChoose = [
'Carefully selected ingredients',
'Convenient daily format',
'Quality-focused manufacturing',
'Transparent product information',
'Designed for modern wellness routines'];