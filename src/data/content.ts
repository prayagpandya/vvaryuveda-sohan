import type { ProcessStep } from '../types/content';

// EDITABLE: shared copy blocks sourced from the client brand document.

export const mainNav = [
{ label: 'Home', to: '/' },
{ label: 'About', to: '/about' },
{ label: 'Products', to: '/products' },
{ label: 'Ingredients', to: '/ingredients' },
{ label: 'Manufacturing', to: '/manufacturing' },
{ label: 'Farm to Formula', to: '/farm-to-formula' },
{ label: 'Wellness Journal', to: '/journal' },
{ label: 'B2B', to: '/b2b' },
{ label: 'Contact', to: '/contact' }];


export const introPoints = [
{ title: 'Quality', text: 'Attention to applicable quality requirements at every stage.' },
{ title: 'Consistency', text: 'Consistently manufactured, batch after batch.' },
{ title: 'Transparency', text: 'Product information that is easy to understand.' },
{ title: 'Convenient Formats', text: 'Contemporary formats designed for today’s lifestyle.' },
{ title: 'Responsible Formulation', text: 'Thoughtfully formulated around carefully selected ingredients.' },
{ title: 'Ingredient Awareness', text: 'Knowing what goes into every product — and why.' }];


export const pillars = [
{ title: 'Tradition', text: 'Respecting Ayurvedic principles and classical knowledge where applicable.' },
{ title: 'Science', text: 'Using contemporary formulation, quality and testing approaches.' },
{ title: 'Quality', text: 'Focusing on ingredient identity, consistency, purity and manufacturing controls.' },
{ title: 'Wellness', text: 'Creating products intended to complement healthy everyday lifestyles.' }];


export const positioningJourney: ProcessStep[] = [
{ title: 'Traditional Knowledge', description: 'Ayurvedic principles and classical knowledge, where applicable.' },
{ title: 'Botanical Ingredients', description: 'Carefully selected ingredients and appropriate raw materials.' },
{ title: 'Formulation Science', description: 'Contemporary formulation, quality and testing approaches.' },
{ title: 'Quality Manufacturing', description: 'Identity, consistency, purity and manufacturing controls.' },
{ title: 'Modern Wellness', description: 'Convenient formats designed for today’s lifestyle.' },
{ title: 'Everyday Consumer', description: 'Wellness as part of everyday life — not an occasional intervention.' }];


export const botanicalApproach: ProcessStep[] = [
{ title: 'Identify', description: 'Understand the botanical ingredient and its traditional or nutritional context.' },
{ title: 'Source', description: 'Select appropriate raw materials from suitable suppliers.' },
{ title: 'Standardise', description: 'Where applicable, work toward consistent specifications and marker compounds.' },
{ title: 'Formulate', description: 'Develop a suitable dosage form and formulation.' },
{ title: 'Test', description: 'Evaluate appropriate quality parameters.' },
{ title: 'Deliver', description: 'Create convenient products for modern consumers.' }];


export const qualityTimeline: ProcessStep[] = [
{ title: 'Raw Material Selection', description: 'Botanical and nutritional raw materials are selected from suitable suppliers.' },
{ title: 'Identity & Specification', description: 'Materials are checked against defined identity and specification parameters.' },
{ title: 'Formulation', description: 'A suitable formulation and dosage form is developed for the product category.' },
{ title: 'Manufacturing', description: 'Production is carried out through the appropriate manufacturing system.' },
{ title: 'In-Process Controls', description: 'Checks during production help maintain batch consistency.' },
{ title: 'Finished Product Testing', description: 'Finished products are evaluated against appropriate quality parameters.' },
{ title: 'Packaging', description: 'Products are packed to protect quality and carry clear label information.' },
{ title: 'Storage', description: 'Products are stored under conditions appropriate to the product.' },
{ title: 'Distribution', description: 'Finished products are supplied according to agreed specifications.' }];


export const qualityPriorities = [
'Raw Material Quality',
'Botanical Identity',
'Purity',
'Consistency',
'Microbiological Quality',
'Appropriate Testing',
'Batch Traceability',
'Proper Packaging',
'Regulatory Compliance'];


export const transparencyItems = [
'Ingredient list',
'Quantity per serving',
'Recommended usage',
'Serving size',
'Batch information',
'Manufacturing details',
'Storage instructions',
'Warnings',
'Regulatory category',
'Customer-care information'];


export const farmJourney: (ProcessStep & {imageKey: string;})[] = [
{ title: 'Soil', description: 'Healthy soil is where every botanical story begins.', imageKey: 'soil' },
{ title: 'Seed', description: 'The right seed and plant material set the foundation for identity.', imageKey: 'soil' },
{ title: 'Cultivation', description: 'Plants are grown with attention to agricultural sustainability.', imageKey: 'farm' },
{ title: 'Harvest', description: 'The right plant part is harvested at the right time.', imageKey: 'harvest' },
{ title: 'Botanical Raw Material', description: 'Harvested material becomes a defined botanical raw material.', imageKey: 'ashwagandha' },
{ title: 'Processing', description: 'Cleaning, drying and milling prepare the material for use.', imageKey: 'ayurveda' },
{ title: 'Extraction / Formulation', description: 'Ingredients are extracted or formulated into a suitable dosage form.', imageKey: 'lab' },
{ title: 'Quality Testing', description: 'Appropriate quality parameters are evaluated.', imageKey: 'lab' },
{ title: 'Finished Product', description: 'The product is packed with clear, responsible label information.', imageKey: 'packaging' },
{ title: 'Consumer', description: 'A convenient product that becomes part of everyday wellness.', imageKey: 'daily' }];


export const manufacturingServices: ProcessStep[] = [
{ title: 'Product Concept Development', description: 'Shaping a product idea around category, audience and format.' },
{ title: 'Formulation Support', description: 'Working toward an appropriate formulation for the intended category.' },
{ title: 'Ingredient Sourcing', description: 'Selecting appropriate raw materials from suitable suppliers.' },
{ title: 'Dosage Form Development', description: 'Developing the right format — tablets, capsules, powders and more.' },
{ title: 'Manufacturing', description: 'Production through the appropriate manufacturing system.' },
{ title: 'Packaging', description: 'Packing finished products according to agreed specifications.' },
{ title: 'Private Label Manufacturing', description: 'Products developed for your brand, under your label.' },
{ title: 'Third-Party Manufacturing', description: 'Manufacturing for businesses without their own infrastructure.' },
{ title: 'Batch Production', description: 'Production in batches according to agreed quantities.' },
{ title: 'Quality Documentation', description: 'Documentation supporting quality and traceability.' },
{ title: 'Regulatory Support', description: 'Guidance aligned with the applicable regulatory category.' }];


export const privateLabelProcess = ['Idea', 'Formulation', 'Prototype', 'Testing', 'Packaging', 'Production', 'Market'];

export const b2bAudiences = [
'Wellness Brands',
'Ayurvedic Clinics',
'Healthcare Professionals',
'Nutrition Companies',
'Startups',
'E-commerce Brands',
'Pharmacy Businesses',
'Corporate Wellness Companies',
'International Buyers'];


export const b2bApproach: ProcessStep[] = [
{ title: 'Understand', description: 'We understand your product concept and target market.' },
{ title: 'Develop', description: 'We work toward an appropriate formulation and format.' },
{ title: 'Validate', description: 'Ingredients and specifications are evaluated according to the applicable category and requirements.' },
{ title: 'Manufacture', description: 'Production is carried out through the appropriate manufacturing system.' },
{ title: 'Deliver', description: 'Finished products are packed and supplied according to agreed specifications.' }];


export const weAvoid = [
'Miracle cures',
'Guaranteed results',
'Disease-treatment promises',
'"100% side-effect free" claims',
'"Detoxes all toxins" claims',
'Unsupported scientific claims'];


export const weFocusOn = [
'Ingredient transparency',
'Traditional context',
'Nutritional information',
'Responsible wellness language',
'Quality',
'Appropriate evidence',
'Consumer education'];


export const sustainabilityAreas: ProcessStep[] = [
{ title: 'Responsible Sourcing', description: 'Choosing suppliers and raw materials with care for where and how botanicals are grown and collected.' },
{ title: 'Agricultural Sustainability', description: 'Supporting cultivation practices that respect the long-term health of soil and land.' },
{ title: 'Farmer Communities', description: 'Recognising that every botanical begins with the people who grow and harvest it.' },
{ title: 'Resource Efficiency', description: 'Considering the use of water, energy and materials across processing and manufacturing.' },
{ title: 'Packaging', description: 'Selecting packaging that protects product quality while considering its environmental footprint.' },
{ title: 'Waste Reduction', description: 'Looking for ways to reduce waste across sourcing, production and packaging.' },
{ title: 'Biodiversity', description: 'Respecting plant diversity and the ecosystems medicinal plants come from.' }];


export const treeMeaning = [
{ part: 'Roots', meaning: 'Earth' },
{ part: 'Trunk', meaning: 'Strength' },
{ part: 'Branches', meaning: 'Growth' },
{ part: 'Leaves', meaning: 'Life' },
{ part: 'Fruit', meaning: 'Nourishment' }];


export const modernLifestyle = [
'Long working hours.',
'Digital lifestyles.',
'Irregular meals.',
'Limited physical activity.',
'Constant travel.',
'Modern stress.'];


export const brandCombines = [
'Traditional knowledge',
'Botanical ingredients',
'Modern formulation',
'Quality manufacturing',
'Responsible communication'];


export const comparisonRows = [
{
  aspect: 'Ingredients',
  ayurvedic: 'Based on classical references or proprietary Ayurvedic formulations, as permitted under the applicable AYUSH framework.',
  nutraceutical: 'Nutrients, botanical ingredients and other permitted ingredients at usage levels specified under the FSSAI framework.'
},
{
  aspect: 'Dosage',
  ayurvedic: 'As per the applicable classical reference or approved product licence and label directions.',
  nutraceutical: 'Recommended usage and, where applicable, duration as specified on the label.'
},
{
  aspect: 'Labelling',
  ayurvedic: 'As required under the relevant AYUSH regulatory framework.',
  nutraceutical: 'As specified by FSSAI — including recommended usage, warnings and relevant nutrient/substance information.'
},
{
  aspect: 'Claims',
  ayurvedic: 'Must be consistent with the product’s licence category and applicable rules.',
  nutraceutical: 'Intended for physiological benefits / maintenance of good health. Disease prevention, treatment and cure claims are restricted unless specifically permitted.'
},
{
  aspect: 'Warnings',
  ayurvedic: 'As applicable to the formulation and regulatory requirements.',
  nutraceutical: 'Label warnings as specified under the framework, where applicable.'
},
{
  aspect: 'Manufacturing Requirements',
  ayurvedic: 'Manufactured under the applicable AYUSH licensing and manufacturing requirements.',
  nutraceutical: 'Manufactured under FSSAI licensing and food safety requirements.'
},
{
  aspect: 'Advertising',
  ayurvedic: 'Subject to rules governing the advertisement of AYUSH products.',
  nutraceutical: 'Subject to FSSAI advertising and claims regulations.'
}];


export const finderOptions = [
{ id: 'daily', label: 'My Daily Wellness', categories: ['daily'], products: ['vrukshya-ashwagandha', 'vrukshya-triphala', 'vrukshya-gut-wellness'] },
{ id: 'herbal', label: 'Herbal Wellness', categories: ['herbal'], products: ['vrukshya-ashwagandha', 'vrukshya-turmeric'] },
{ id: 'nutrition', label: 'Nutritional Support', categories: ['nutraceuticals', 'daily'], products: ['vrukshya-gut-wellness'] },
{ id: 'ayurvedic', label: 'Ayurvedic Formulation', categories: ['ayurvedic'], products: ['vrukshya-triphala', 'vrukshya-ashwagandha'] },
{ id: 'womens', label: "Women's Wellness", categories: ['womens'], products: ['vrukshya-womens-wellness'] },
{ id: 'mens', label: "Men's Wellness", categories: ['mens'], products: ['vrukshya-ashwagandha'] },
{ id: 'active', label: 'Active Lifestyle', categories: ['joint-mobility', 'mens'], products: ['vrukshya-turmeric'] },
{ id: 'ageing', label: 'Healthy Ageing', categories: ['healthy-ageing'], products: ['vrukshya-turmeric', 'vrukshya-womens-wellness'] }];