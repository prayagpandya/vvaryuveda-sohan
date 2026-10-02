import type { Ingredient } from '../types/content';
import { images } from './images';

/**
 * EDITABLE: "Know Your Ingredient" educational library.
 * General educational content — to be reviewed by the client's Ayurveda/regulatory expert before publication.
 * Contains no treatment or cure claims.
 */
const commonSafety =
'Use only as directed on the product label. Individuals who are pregnant, breastfeeding, taking medicines, managing a medical condition or considering use for children should seek appropriate professional advice before use.';

export const ingredients: Ingredient[] = [
{
  slug: 'ashwagandha',
  name: 'Ashwagandha',
  botanicalName: 'Withania somnifera',
  partUsed: 'Root',
  partGroup: 'Root',
  image: images.ashwagandha,
  summary: 'A classical Ayurvedic root, traditionally associated with vitality and balanced wellbeing.',
  traditionalContext:
  'In Ayurvedic literature, Ashwagandha is described among the Rasayana herbs — botanicals traditionally associated with vitality, strength and overall wellbeing.',
  profile:
  'The root contains naturally occurring compounds known as withanolides, which are commonly used as marker compounds when specifying ashwagandha extracts.',
  processing:
  'Available as dried root powder or as standardised root extracts, where extraction parameters and withanolide content are defined in the specification.',
  quality:
  'Botanical identity, plant part used (root versus aerial parts), marker compound content, heavy metals and microbiological quality are key considerations.',
  formats: ['Capsules', 'Tablets', 'Powders', 'Churnas'],
  safety: commonSafety,
  faqs: [
  {
    question: 'Why does the plant part matter?',
    answer:
    'Traditional Ayurvedic use focuses on the root. Specifying the plant part helps ensure the ingredient matches its intended traditional and quality profile.'
  },
  {
    question: 'What does "standardised extract" mean for ashwagandha?',
    answer:
    'It means the extract is produced to a defined specification, typically including a consistent level of marker compounds such as withanolides.'
  }]

},
{
  slug: 'amla',
  name: 'Amla',
  botanicalName: 'Phyllanthus emblica (syn. Emblica officinalis)',
  partUsed: 'Fruit',
  partGroup: 'Fruit',
  image: images.amla,
  summary: 'The Indian gooseberry — a cherished botanical in Ayurvedic and Indian food traditions.',
  traditionalContext:
  'Known as Amalaki in Ayurveda, it is one of the three fruits of Triphala and is traditionally regarded as a Rasayana botanical.',
  profile: 'Amla fruit naturally contains vitamin C along with polyphenols and tannins.',
  processing:
  'Used fresh, dried and powdered, or as aqueous extracts. Processing conditions influence the retention of naturally occurring nutrients.',
  quality: 'Fruit maturity, drying method, moisture content, identity and microbiological quality.',
  formats: ['Powders', 'Churnas', 'Tablets', 'Capsules', 'Functional foods'],
  safety: commonSafety,
  faqs: [
  { question: 'Is Amla the same as Amalaki?', answer: 'Yes. Amalaki is the Sanskrit/Ayurvedic name for Amla, the Indian gooseberry.' },
  {
    question: 'Does processing affect amla?',
    answer: 'Yes. Drying, heat and storage conditions can influence naturally occurring nutrients, which is why processing is specified carefully.'
  }]

},
{
  slug: 'turmeric',
  name: 'Turmeric',
  botanicalName: 'Curcuma longa',
  partUsed: 'Rhizome',
  partGroup: 'Rhizome',
  image: images.turmeric,
  summary: "India's golden spice — one of the country's most recognised traditional botanicals.",
  traditionalContext:
  'Known as Haridra in Ayurveda, turmeric has long been part of Indian culinary, cultural and traditional wellness practices.',
  profile: 'Turmeric rhizome contains curcuminoids, including curcumin, alongside volatile oils.',
  processing:
  'Used as dried rhizome powder or as extracts standardised to curcuminoid content. Some formulations pair turmeric with other ingredients to address formulation needs.',
  quality: 'Curcuminoid content, identity, absence of adulterants and synthetic colours, heavy metals and microbiological quality.',
  formats: ['Capsules', 'Tablets', 'Powders', 'Functional foods', 'Herbal teas'],
  safety: commonSafety,
  faqs: [
  { question: 'What is the difference between turmeric and curcumin?', answer: 'Curcumin is one of the curcuminoids naturally present in turmeric rhizome. Turmeric is the whole botanical.' },
  { question: 'Why test turmeric for adulteration?', answer: 'Testing helps confirm botanical identity and the absence of added colours or foreign materials.' }]

},
{
  slug: 'triphala',
  name: 'Triphala',
  botanicalName: 'Emblica officinalis, Terminalia chebula, Terminalia bellirica',
  partUsed: 'Fruit (three-fruit combination)',
  partGroup: 'Fruit',
  image: images.triphala,
  summary: 'Three classical botanicals. One timeless Ayurvedic tradition.',
  traditionalContext:
  'Triphala — literally "three fruits" — is a classical Ayurvedic combination of Amalaki, Haritaki and Bibhitaki, widely referenced in traditional texts.',
  profile: 'The three fruits are naturally rich in tannins and polyphenols.',
  processing:
  'Prepared as a churna (powder) from dried fruits in defined proportions, or as extracts. Ratio and processing follow the applicable reference or formulation.',
  quality: 'Identity of each of the three fruits, ratio verification, moisture, heavy metals and microbiological quality.',
  formats: ['Churnas', 'Tablets', 'Capsules', 'Powders'],
  safety: commonSafety,
  faqs: [
  { question: 'What are the three fruits in Triphala?', answer: 'Amalaki (Emblica officinalis), Haritaki (Terminalia chebula) and Bibhitaki (Terminalia bellirica).' },
  {
    question: 'Is Triphala an Ayurvedic product or a supplement?',
    answer: 'It depends on how the finished product is classified and licensed. The regulatory and claims framework differs between categories.'
  }]

},
{
  slug: 'shatavari',
  name: 'Shatavari',
  botanicalName: 'Asparagus racemosus',
  partUsed: 'Root',
  partGroup: 'Root',
  image: images.shatavari,
  summary: "A classical Ayurvedic root traditionally associated with women's wellness.",
  traditionalContext:
  "In Ayurvedic tradition, Shatavari is described as a Rasayana and is traditionally associated with women's wellness across life stages.",
  profile: 'The tuberous roots contain steroidal saponins, often referred to as shatavarins.',
  processing: 'Used as dried root powder or as extracts standardised to saponin content.',
  quality: 'Botanical identity, root quality, saponin content where specified, moisture and microbiological quality.',
  formats: ['Powders', 'Capsules', 'Tablets', 'Churnas'],
  safety: commonSafety,
  faqs: [
  { question: 'Which part of Shatavari is used?', answer: 'The tuberous root is the part traditionally used in Ayurveda.' },
  { question: 'Is professional advice needed?', answer: "Women's-health products need careful formulation and review; seek appropriate professional advice where applicable." }]

},
{
  slug: 'brahmi',
  name: 'Brahmi',
  botanicalName: 'Bacopa monnieri',
  partUsed: 'Whole plant / aerial parts',
  partGroup: 'Whole plant',
  image: images.brahmi,
  summary: 'A small creeping herb with a long history in traditional Ayurvedic knowledge.',
  traditionalContext:
  'Brahmi is described in Ayurvedic texts as a Medhya Rasayana — a category of herbs traditionally associated with the mind.',
  profile: 'Bacopa contains saponins known as bacosides, commonly used as marker compounds.',
  processing: 'Used as dried herb powder or as extracts standardised to bacoside content.',
  quality: 'Identity (Brahmi is sometimes confused with other plants), bacoside content, heavy metals and microbiological quality.',
  formats: ['Capsules', 'Tablets', 'Powders', 'Syrups'],
  safety: commonSafety,
  faqs: [
  { question: 'Why is botanical identity important for Brahmi?', answer: 'The common name "Brahmi" is used for more than one plant, so verifying Bacopa monnieri is essential.' },
  { question: 'What are bacosides?', answer: 'Naturally occurring saponins in Bacopa, often used to standardise extracts.' }]

},
{
  slug: 'guduchi',
  name: 'Guduchi',
  botanicalName: 'Tinospora cordifolia',
  partUsed: 'Stem',
  partGroup: 'Stem',
  image: images.guduchi,
  summary: 'A climbing botanical, known in Ayurveda as Amrita.',
  traditionalContext: 'Guduchi is described among the Rasayana herbs in Ayurvedic texts and is widely used in traditional formulations.',
  profile: 'The stem contains diterpenoid lactones, alkaloids and polysaccharides.',
  processing: 'Used as dried stem powder, aqueous extract (traditionally known as satva) or standardised extracts.',
  quality: 'Correct species identification, plant part, moisture, heavy metals and microbiological quality.',
  formats: ['Tablets', 'Capsules', 'Powders', 'Churnas'],
  safety: commonSafety,
  faqs: [
  { question: 'Why is the stem used?', answer: 'Ayurvedic tradition primarily uses the stem of Guduchi.' },
  { question: 'What is Guduchi satva?', answer: 'A traditional starch-rich aqueous preparation derived from the stem.' }]

},
{
  slug: 'tulsi',
  name: 'Tulsi',
  botanicalName: 'Ocimum tenuiflorum (syn. Ocimum sanctum)',
  partUsed: 'Leaf',
  partGroup: 'Leaf',
  image: images.tulsi,
  summary: 'Holy basil — a botanical woven into everyday Indian life and tradition.',
  traditionalContext: 'Tulsi holds a special place in Indian households and Ayurvedic tradition, where it is widely used in daily wellness practices.',
  profile: 'Tulsi leaves contain volatile oils such as eugenol, along with flavonoids.',
  processing: 'Used as dried leaf for infusions, as leaf powder, or as extracts.',
  quality: 'Species identity, leaf quality, volatile oil content, pesticide residues and microbiological quality.',
  formats: ['Herbal teas', 'Capsules', 'Syrups', 'Powders'],
  safety: commonSafety,
  faqs: [
  { question: 'Is Tulsi the same as culinary basil?', answer: 'No. Tulsi (holy basil) is a different species from sweet basil used in cooking.' },
  { question: 'What formats is Tulsi used in?', answer: 'Most commonly herbal infusions, as well as capsules, syrups and powders.' }]

},
{
  slug: 'ginger',
  name: 'Ginger',
  botanicalName: 'Zingiber officinale',
  partUsed: 'Rhizome',
  partGroup: 'Rhizome',
  image: images.ginger,
  summary: 'A familiar kitchen botanical, valued in Ayurveda as Shunthi when dried.',
  traditionalContext: 'Fresh ginger (Ardraka) and dried ginger (Shunthi) are both used in Ayurvedic tradition and Indian cuisine.',
  profile: 'Ginger contains pungent compounds known as gingerols and, in dried ginger, shogaols.',
  processing: 'Used fresh, dried and powdered, or as extracts and oleoresins.',
  quality: 'Identity, pungency compounds, moisture, pesticide residues and microbiological quality.',
  formats: ['Powders', 'Herbal teas', 'Capsules', 'Syrups', 'Functional foods'],
  safety: commonSafety,
  faqs: [
  { question: 'Why is dried ginger different from fresh?', answer: 'Drying changes its composition — for example, some gingerols convert to shogaols.' },
  { question: 'Is ginger used in food as well?', answer: 'Yes, ginger is widely used as a culinary spice as well as in wellness products.' }]

},
{
  slug: 'moringa',
  name: 'Moringa',
  botanicalName: 'Moringa oleifera',
  partUsed: 'Leaf',
  partGroup: 'Leaf',
  image: images.moringa,
  summary: 'The drumstick tree — a nutrient-dense leaf familiar across Indian kitchens.',
  traditionalContext: 'Known as Shigru in Ayurveda, moringa has long been part of Indian food traditions.',
  profile: 'Moringa leaves naturally contain protein, vitamins, minerals and polyphenols.',
  processing: 'Leaves are shade- or low-temperature dried and milled into powder, or extracted.',
  quality: 'Drying conditions, colour, moisture, heavy metals and microbiological quality.',
  formats: ['Powders', 'Capsules', 'Tablets', 'Functional foods'],
  safety: commonSafety,
  faqs: [
  { question: 'Which part of moringa is commonly used?', answer: 'The leaves, typically dried and powdered for nutritional products.' },
  { question: 'Why does drying matter?', answer: 'Gentle drying helps preserve colour and naturally occurring nutrients.' }]

},
{
  slug: 'neem',
  name: 'Neem',
  botanicalName: 'Azadirachta indica',
  partUsed: 'Leaf / bark',
  partGroup: 'Leaf',
  image: images.neem,
  summary: 'A deeply rooted Indian tree, part of traditional practice for generations.',
  traditionalContext: 'Neem (Nimba) is widely referenced in Ayurvedic tradition and Indian household practices.',
  profile: 'Neem contains limonoids such as nimbin and azadirachtin, along with flavonoids.',
  processing: 'Used as dried leaf powder, bark preparations, extracts and seed oil, depending on the product.',
  quality: 'Plant part identity, extract specification, heavy metals and microbiological quality.',
  formats: ['Tablets', 'Capsules', 'Powders', 'Oils'],
  safety: commonSafety + ' Neem preparations should be used strictly according to label directions.',
  faqs: [
  { question: 'Which parts of neem are used?', answer: 'Leaves, bark and seed oil are used in different product types.' },
  { question: 'Is neem suitable for everyone?', answer: 'Not necessarily. Use according to the label and seek professional advice where applicable.' }]

},
{
  slug: 'boswellia',
  name: 'Boswellia',
  botanicalName: 'Boswellia serrata',
  partUsed: 'Oleo-gum resin',
  partGroup: 'Resin',
  image: images.boswellia,
  summary: 'Indian frankincense — an aromatic resin known in Ayurveda as Shallaki.',
  traditionalContext: 'Shallaki has a long history of use in Ayurvedic tradition and appears in formulations focused on mobility.',
  profile: 'The resin contains boswellic acids, commonly used as marker compounds.',
  processing: 'Resin is purified and extracted, with extracts standardised to boswellic acid content.',
  quality: 'Resin identity, boswellic acid content, residual solvents and microbiological quality.',
  formats: ['Capsules', 'Tablets'],
  safety: commonSafety,
  faqs: [
  { question: 'What is Boswellia resin?', answer: 'An oleo-gum resin collected from the bark of the Boswellia serrata tree.' },
  { question: 'What are boswellic acids?', answer: 'Naturally occurring compounds in the resin, often used to standardise extracts.' }]

}];