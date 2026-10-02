export type FAQ = {question: string;answer: string;};

export type Certification = {name: string;issuer: string;reference: string;documentUrl?: string;};

export type CategorySlug =
'ayurvedic' |
'nutraceuticals' |
'herbal' |
'womens' |
'mens' |
'daily' |
'joint-mobility' |
'healthy-ageing';

export type Category = {
  slug: CategorySlug;
  name: string;
  headline: string;
  description: string;
  intro: string;
  portfolio: string[];
  image: string;
  note?: string;
};

export type ProductIngredient = {name: string;role: string;};

export type ProductConcept = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  positioning: string[];
  categories: CategorySlug[];
  categoryLabel: string;
  image: string;
  keyIngredients: ProductIngredient[];
  brandStory?: string;
  listItems?: {title: string;items: string[];};
  complianceNote: string;
  relatedIngredients: string[];
};

export type PlantPart = 'Root' | 'Rhizome' | 'Fruit' | 'Leaf' | 'Stem' | 'Resin' | 'Whole plant';

export type Ingredient = {
  slug: string;
  name: string;
  botanicalName: string;
  partUsed: string;
  partGroup: PlantPart;
  image: string;
  summary: string;
  traditionalContext: string;
  profile: string;
  processing: string;
  quality: string;
  formats: string[];
  safety: string;
  faqs: FAQ[];
};

export type JournalCategory = 'Ayurveda' | 'Ingredients' | 'Nutraceuticals' | 'Consumer Education';

export type ArticleSection = {heading: string;paragraphs: string[];};

export type Article = {
  slug: string;
  title: string;
  category: JournalCategory;
  excerpt: string;
  readTime: number;
  image: string;
  sections: ArticleSection[];
};

export type ProcessStep = {title: string;description: string;};