import type { Article } from '../types/content';
import { images } from './images';

/**
 * EDITABLE: VRIKSHA VAIDYA AYURVEDA Wellness Journal. Titles from the client brand document.
 * Body copy is general educational draft content — review before publication.
 */
export const articles: Article[] = [
{
  slug: 'what-is-ayurveda',
  title: 'What Is Ayurveda?',
  category: 'Ayurveda',
  excerpt: "An introduction to one of India's longstanding systems of traditional knowledge.",
  readTime: 5,
  image: images.ayurveda,
  sections: [
  {
    heading: 'A traditional system of knowledge',
    paragraphs: [
    'Ayurveda represents one of India\'s longstanding systems of traditional knowledge. The word combines "Ayu" (life) and "Veda" (knowledge) — often translated as the knowledge of life.',
    'Its classical texts describe principles of daily living, seasonal routines, diet and the use of herbs and formulations.']

  },
  {
    heading: 'Ayurveda today',
    paragraphs: [
    'Today, Ayurvedic principles can inspire a more balanced approach to everyday living. In India, products classified as Ayurvedic medicines are governed under the relevant AYUSH regulatory framework.']

  }]

},
{
  slug: 'understanding-dinacharya',
  title: 'Understanding Dinacharya',
  category: 'Ayurveda',
  excerpt: 'The Ayurvedic idea of a daily routine — and why consistency matters.',
  readTime: 4,
  image: images.daily,
  sections: [
  {
    heading: 'The daily routine',
    paragraphs: [
    'Dinacharya refers to the daily routine described in Ayurvedic texts — a rhythm for waking, eating, activity and rest.',
    'Its central idea is simple: wellness is shaped by what we do every day, not by occasional interventions.']

  },
  {
    heading: 'A modern reading',
    paragraphs: ['Nutrition. Rest. Movement. Healthy habits. Consistency. These everyday foundations remain timeless, even as lifestyles change.']
  }]

},
{
  slug: 'what-is-rasayana',
  title: 'What Is Rasayana?',
  category: 'Ayurveda',
  excerpt: 'Exploring a classical Ayurvedic category associated with vitality and wellbeing.',
  readTime: 4,
  image: images.amla,
  sections: [
  {
    heading: 'A classical concept',
    paragraphs: [
    'Rasayana is a branch of Ayurveda traditionally associated with vitality and overall wellbeing. Several well-known botanicals, such as Amalaki and Ashwagandha, are described as Rasayana herbs.']

  },
  {
    heading: 'Understanding it responsibly',
    paragraphs: ['Rasayana is a traditional concept. Modern products inspired by it should be communicated according to their applicable category, approved formulation and available evidence.']
  }]

},
{
  slug: 'understanding-ayurvedic-herbs',
  title: 'Understanding Ayurvedic Herbs',
  category: 'Ayurveda',
  excerpt: 'How botanicals are described in Ayurveda — and what modern quality adds.',
  readTime: 5,
  image: images.intro,
  sections: [
  {
    heading: 'Herbs in tradition',
    paragraphs: ['Plants have been part of traditional Indian wellness practices for generations. Ayurvedic texts describe herbs by their properties, plant parts and traditional uses.']
  },
  {
    heading: 'Herbs in modern products',
    paragraphs: ['Modern formulation adds attention to botanical identity, the correct plant part, consistent specifications and appropriate testing.']
  }]

},
{
  slug: 'ayurvedic-approach-to-daily-wellness',
  title: 'Ayurvedic Approach to Daily Wellness',
  category: 'Ayurveda',
  excerpt: 'Why Ayurveda sees wellness as part of everyday life.',
  readTime: 4,
  image: images.tulsi,
  sections: [
  {
    heading: 'Wellness as a lifestyle',
    paragraphs: [
    'Long working hours, digital lifestyles, irregular meals and constant travel have changed how we live. Ayurveda\'s principles can inspire a more balanced approach.',
    'We believe wellness should become part of everyday life — not an occasional intervention.']

  }]

},
{
  slug: 'ashwagandha-traditional-uses-modern-understanding',
  title: 'Ashwagandha: Traditional Uses & Modern Understanding',
  category: 'Ingredients',
  excerpt: 'A classical root, traditionally associated with vitality and balanced wellbeing.',
  readTime: 6,
  image: images.ashwagandha,
  sections: [
  {
    heading: 'In tradition',
    paragraphs: ['Ashwagandha (Withania somnifera) is described among the Rasayana herbs in Ayurveda and is traditionally associated with vitality and balanced wellbeing.']
  },
  {
    heading: 'In modern formulation',
    paragraphs: ['Modern products often use root powder or root extracts standardised to withanolides. Plant part, specification and quality testing are important considerations.']
  }]

},
{
  slug: 'amla-the-indian-botanical-treasure',
  title: 'Amla: The Indian Botanical Treasure',
  category: 'Ingredients',
  excerpt: 'The Indian gooseberry, valued in both Ayurveda and Indian kitchens.',
  readTime: 4,
  image: images.amla,
  sections: [
  {
    heading: 'Amalaki',
    paragraphs: ['Amla — Amalaki in Ayurveda — is one of the three fruits of Triphala. The fruit naturally contains vitamin C, polyphenols and tannins.']
  }]

},
{
  slug: 'understanding-triphala',
  title: 'Understanding Triphala',
  category: 'Ingredients',
  excerpt: 'Three classical botanicals. One timeless Ayurvedic tradition.',
  readTime: 5,
  image: images.triphala,
  sections: [
  {
    heading: 'Three fruits',
    paragraphs: ['Triphala combines Amalaki, Haritaki and Bibhitaki. It is one of the most widely referenced combinations in Ayurvedic tradition.']
  },
  {
    heading: 'Category matters',
    paragraphs: ['A Triphala product may be an Ayurvedic medicine/proprietary Ayurvedic product or fall under a food/nutraceutical category — and the claims framework differs.']
  }]

},
{
  slug: 'shatavari-and-traditional-womens-wellness',
  title: "Shatavari and Traditional Women's Wellness",
  category: 'Ingredients',
  excerpt: "A classical root traditionally associated with women's wellness.",
  readTime: 4,
  image: images.shatavari,
  sections: [
  {
    heading: 'In tradition',
    paragraphs: ["Shatavari (Asparagus racemosus) is described as a Rasayana and is traditionally associated with women's wellness across life stages."]
  },
  {
    heading: 'Careful formulation',
    paragraphs: ["Women's-health products need especially careful formulation, target-group and claim review."]
  }]

},
{
  slug: 'turmeric-and-botanical-wellness',
  title: 'Turmeric and Botanical Wellness',
  category: 'Ingredients',
  excerpt: "Understanding India's golden spice beyond the kitchen.",
  readTime: 4,
  image: images.turmeric,
  sections: [
  {
    heading: 'Haridra',
    paragraphs: ['Turmeric (Curcuma longa), known as Haridra in Ayurveda, contains curcuminoids including curcumin. Quality depends on identity, curcuminoid content and the absence of adulterants.']
  }]

},
{
  slug: 'brahmi-traditional-ayurvedic-knowledge',
  title: 'Brahmi: Traditional Ayurvedic Knowledge',
  category: 'Ingredients',
  excerpt: 'A small creeping herb with a long history in Ayurvedic texts.',
  readTime: 4,
  image: images.brahmi,
  sections: [
  {
    heading: 'Medhya Rasayana',
    paragraphs: ['Brahmi (Bacopa monnieri) is described as a Medhya Rasayana in Ayurveda. Because the name "Brahmi" can refer to more than one plant, botanical identity is essential.']
  }]

},
{
  slug: 'what-are-nutraceuticals',
  title: 'What Are Nutraceuticals?',
  category: 'Nutraceuticals',
  excerpt: 'The space between everyday nutrition and specialised wellness.',
  readTime: 5,
  image: images.lab,
  sections: [
  {
    heading: 'A defined category',
    paragraphs: [
    'Nutraceuticals occupy an important space between everyday nutrition and specialised wellness.',
    'In India, nutraceuticals fall under the FSSAI food regulatory framework and are intended for physiological benefits/maintenance of good health rather than disease treatment or cure.']

  }]

},
{
  slug: 'nutraceuticals-vs-health-supplements',
  title: 'Nutraceuticals vs Health Supplements',
  category: 'Nutraceuticals',
  excerpt: 'Two related categories within the FSSAI framework.',
  readTime: 4,
  image: images.manufacturing,
  sections: [
  {
    heading: 'Related, not identical',
    paragraphs: ["FSSAI's framework covers health supplements and nutraceuticals among several regulated food categories, each with requirements for ingredients, usage levels, formats, labelling and claims."]
  }]

},
{
  slug: 'how-to-read-a-supplement-label',
  title: 'How to Read a Supplement Label',
  category: 'Nutraceuticals',
  excerpt: 'What to look for beyond the product name.',
  readTime: 5,
  image: images.packaging,
  sections: [
  {
    heading: 'What a label should tell you',
    paragraphs: ['Look for the ingredient list, quantity per serving, serving size, recommended usage, duration where applicable, warnings, batch information, storage instructions and the regulatory category.']
  }]

},
{
  slug: 'understanding-botanical-extracts',
  title: 'Understanding Botanical Extracts',
  category: 'Nutraceuticals',
  excerpt: 'Powders, extracts and what the difference means.',
  readTime: 5,
  image: images.lab,
  sections: [
  {
    heading: 'Powder or extract?',
    paragraphs: ['A botanical powder is the dried, milled plant part. An extract is produced by drawing selected constituents out using a solvent such as water or ethanol, under defined conditions.']
  }]

},
{
  slug: 'why-standardisation-matters',
  title: 'Why Standardisation Matters',
  category: 'Nutraceuticals',
  excerpt: 'Consistent specifications and marker compounds, explained.',
  readTime: 4,
  image: images.boswellia,
  sections: [
  {
    heading: 'Consistency',
    paragraphs: ['Where applicable, standardisation works toward consistent specifications and marker compounds — helping each batch remain comparable to the last.']
  }]

},
{
  slug: 'how-nutraceutical-products-are-manufactured',
  title: 'How Nutraceutical Products Are Manufactured',
  category: 'Nutraceuticals',
  excerpt: 'From raw material selection to distribution.',
  readTime: 6,
  image: images.manufacturing,
  sections: [
  {
    heading: 'The process',
    paragraphs: ['Raw material selection, identity and specification, formulation, manufacturing, in-process controls, finished product testing, packaging, storage and distribution.']
  }]

},
{
  slug: 'how-to-choose-an-ayurvedic-product',
  title: 'How to Choose an Ayurvedic Product',
  category: 'Consumer Education',
  excerpt: 'A thoughtful checklist for everyday choices.',
  readTime: 4,
  image: images.ayurveda,
  sections: [
  {
    heading: 'Questions to ask',
    paragraphs: ['What category is the product? Are the ingredients and quantities clearly listed? Are usage directions and precautions provided? Does the communication avoid exaggerated promises?']
  }]

},
{
  slug: 'what-does-herbal-really-mean',
  title: 'What Does "Herbal" Really Mean?',
  category: 'Consumer Education',
  excerpt: 'Why "herbal" and "natural" are not quality guarantees on their own.',
  readTime: 4,
  image: images.neem,
  sections: [
  {
    heading: 'Beyond the word',
    paragraphs: ['"Herbal" describes the source of an ingredient — not its quality, identity or suitability. Botanical identity, specifications and testing tell you far more than "100% natural".']
  }]

},
{
  slug: 'how-to-check-product-labels',
  title: 'How to Check Product Labels',
  category: 'Consumer Education',
  excerpt: "Modern consumers want to know more than a product name.",
  readTime: 4,
  image: images.packaging,
  sections: [
  {
    heading: 'Transparency',
    paragraphs: ['Product information should be easy to understand: ingredients, quantity per serving, usage, batch and manufacturing details, storage, warnings and customer-care information.']
  }]

},
{
  slug: 'why-dosage-matters',
  title: 'Why Dosage Matters',
  category: 'Consumer Education',
  excerpt: 'Why following label directions is essential.',
  readTime: 3,
  image: images.ginger,
  sections: [
  {
    heading: 'Use as directed',
    paragraphs: ['Products should be used according to the label directions. Dosage is determined by the product\'s formulation and regulatory category, and more is not necessarily better.']
  }]

},
{
  slug: 'when-should-you-consult-a-healthcare-professional',
  title: 'When Should You Consult a Healthcare Professional?',
  category: 'Consumer Education',
  excerpt: 'Situations where professional advice should come first.',
  readTime: 3,
  image: images.ageing,
  sections: [
  {
    heading: 'Seek advice first',
    paragraphs: ['Individuals who are pregnant, breastfeeding, taking medicines, managing a medical condition or considering use for children should seek appropriate professional advice before using wellness products.']
  }]

}];


export const journalCategories = ['Ayurveda', 'Ingredients', 'Nutraceuticals', 'Consumer Education'] as const;