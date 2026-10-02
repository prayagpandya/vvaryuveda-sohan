import type { Category } from '../types/content';
import { images } from './images';

// EDITABLE: product categories. Source: client brand document (sections 6–19, 37).
export const categories: Category[] = [
{
  slug: 'ayurvedic',
  name: 'Ayurvedic Products',
  headline: 'Wisdom That Has Travelled Through Generations',
  description: 'Traditional formulations inspired by Ayurvedic knowledge.',
  intro:
  "Ayurveda's traditional pharmacopeia contains a vast knowledge of herbs, formulations and wellness principles. Our Ayurvedic Classics collection can feature products based on appropriate classical references or formulations, depending on actual licensed products.",
  portfolio: [
  'Classical-inspired formulations',
  'Proprietary Ayurvedic formulations',
  'Herbal wellness products',
  'Ayurvedic personal wellness',
  'Digestive wellness',
  'Daily vitality',
  "Women's wellness",
  "Men's wellness",
  'Joint & mobility wellness',
  'Stress & relaxation wellness'],

  image: images.ayurveda
},
{
  slug: 'nutraceuticals',
  name: 'Nutraceuticals',
  headline: 'Nutrition Designed for Modern Lifestyles',
  description: 'Nutrition-focused formulations for everyday wellness.',
  intro:
  'Nutraceuticals occupy an important space between everyday nutrition and specialised wellness. Vrukshya Vaidya Ayurveda develops nutraceutical concepts around nutrients, botanical ingredients and other permitted ingredients appropriate to the relevant product category.',
  portfolio: [
  'Vitamins & minerals',
  'Botanical extracts',
  'Herbal nutrition',
  'Daily wellness supplements',
  'Antioxidant formulations',
  'Bone & joint nutrition',
  'Energy & vitality',
  "Women's nutritional wellness",
  "Men's nutritional wellness",
  'Digestive wellness',
  'Sports & active lifestyle nutrition',
  'Healthy ageing support'],

  image: images.lab,
  note: "FSSAI's current framework covers health supplements and nutraceuticals among several regulated food categories and specifies requirements for ingredients, usage levels, formats, labelling and claims."
},
{
  slug: 'herbal',
  name: 'Herbal Wellness',
  headline: 'The Intelligence of Plants',
  description: 'Botanical products designed for contemporary lifestyles.',
  intro:
  'Plants have been part of traditional Indian wellness practices for generations. Vrukshya Vaidya Ayurveda explores the responsible use of botanical ingredients in products designed around modern wellness requirements.',
  portfolio: ['Identify', 'Source', 'Standardise', 'Formulate', 'Test', 'Deliver'],
  image: images.tulsi
},
{
  slug: 'womens',
  name: "Women's Wellness",
  headline: 'Wellness Designed Around Every Stage of Womanhood',
  description: "A dedicated category for women's nutritional and Ayurvedic wellness needs.",
  intro:
  'HER • HERBAL WELLNESS — thoughtfully formulated botanical wellness for women, across Daily Wellness, Digestive Wellness, Cycle Wellness, Healthy Ageing, Bone & Nutritional Wellness and Beauty From Within.',
  portfolio: [
  "Women's daily nutrition",
  'Iron / micronutrient products',
  'Botanical wellness',
  'Bone nutrition',
  'Healthy ageing',
  'Menstrual wellness',
  'Prenatal/postnatal products, if appropriately formulated and regulated'],

  image: images.womens,
  note: "Women's-health products need especially careful formulation, target-group and claim review."
},
{
  slug: 'mens',
  name: "Men's Wellness",
  headline: "Everyday Vitality. Modern Men's Nutrition.",
  description: 'Nutritional and botanical support for active lifestyles.',
  intro:
  "HIM • HERBAL WELLNESS — traditional botanicals for modern men's lifestyles, across Daily Vitality, Active Lifestyle, Stress & Relaxation, Healthy Ageing and Nutritional Wellness.",
  portfolio: [
  'Daily nutrition',
  'Energy & vitality',
  'Sports nutrition',
  'Healthy ageing',
  "Men's nutritional wellness",
  'Botanical wellness'],

  image: images.mens,
  note: 'Claims are communicated only where the relevant product category and regulatory approvals specifically support them.'
},
{
  slug: 'daily',
  name: 'Daily Wellness',
  headline: 'Everyday Wellness Starts With Everyday Habits',
  description: 'Simple products for consistent wellness routines.',
  intro:
  'This category is positioned around nutritional support and healthy lifestyle, rather than promising disease prevention. Nutrition. Rest. Movement. Healthy habits. Consistency. Wellness is a lifestyle, not a single capsule.',
  portfolio: ['Vitamin C', 'Zinc', 'Vitamin D', 'Botanical formulations', 'Herbal wellness blends'],
  image: images.daily
},
{
  slug: 'joint-mobility',
  name: 'Joint & Mobility',
  headline: 'Move More. Live Fully.',
  description: 'Botanical and nutritional wellness for active lifestyles and everyday mobility.',
  intro:
  'A botanical and nutritional wellness category focused on supporting active lifestyles and everyday mobility. The exact ingredient combination and claims should be based on the finished product and applicable regulations.',
  portfolio: ['Turmeric/curcumin', 'Boswellia', 'Collagen', 'Calcium', 'Vitamin D', 'Botanical extracts'],
  image: images.boswellia
},
{
  slug: 'healthy-ageing',
  name: 'Healthy Ageing',
  headline: 'Thoughtful Wellness for Every Stage of Life',
  description: "Healthy ageing support within our nutraceutical, women's and men's portfolios.",
  intro:
  "Healthy ageing appears across the Vrukshya Vaidya portfolio — within nutraceuticals, women's wellness and men's wellness — approached through nutritional and botanical support as part of a balanced lifestyle.",
  portfolio: ['Healthy ageing support', 'Bone & nutritional wellness', 'Botanical wellness', 'Daily nutrition'],
  image: images.ageing
}];


export const productFormats = [
'Tablets',
'Capsules',
'Powders',
'Syrups',
'Oils',
'Churnas',
'Herbal teas',
'Sachets',
'Functional foods'];