export const brand = {
  name: "ÉLUNOR",
  tagline: "Fragrances for the night.",
  statement:
    "A perfume house for scent that feels personal, mysterious, and unforgettable.",
};

export const ingredients: { name: string; note: string; seed: string }[] = [
  { name: "Oud", note: "Smoke and resin. The deep, low heart of the house.", seed: "oud" },
  { name: "Amber", note: "Golden warmth that holds a scent close to the skin.", seed: "amber" },
  { name: "Rose", note: "Soft and serious. A petal with a shadow behind it.", seed: "rose" },
  { name: "Vanilla", note: "Dark and creamy, never sugary. A slow finish.", seed: "vanilla" },
  { name: "Musk", note: "The quiet that makes everything else feel intimate.", seed: "musk" },
  { name: "Bergamot", note: "A cold spark of light at the very first breath.", seed: "bergamot" },
  { name: "Saffron", note: "Spice with leather in its memory. Rare and bold.", seed: "saffron" },
];

export const story = {
  eyebrow: "The house",
  heading: "Born of night and the things we keep unsaid",
  body: "ÉLUNOR began with a single idea: that scent is the closest thing we have to memory you can wear. Each fragrance is composed slowly, in small batches, to feel like a private room after midnight.",
  quote: "We are not making perfume. We are bottling the hour after the party ends.",
};

export const philosophy = {
  heading: "Memory, mood, and elegance, held in one bottle",
  pillars: [
    {
      title: "Memory",
      body: "We build around the notes that pull people back to a place, a person, a night they almost forgot.",
    },
    {
      title: "Mood",
      body: "A fragrance should change the air in a room before a single word is spoken.",
    },
    {
      title: "Elegance",
      body: "Restraint is the luxury. Nothing loud, nothing rushed, nothing that asks for attention.",
    },
  ],
};

export const editorial = {
  eyebrow: "Campaign",
  heading: "Worn after dark",
  body: "Photographed at the edge of the evening, when the city softens and scent becomes the only thing that travels.",
};

export const testimonials: { quote: string; name: string; role: string }[] = [
  {
    quote:
      "Noir Velvet is the first fragrance in years that strangers stop me to ask about. It feels like it was made for one person.",
    name: "Inès Caron",
    role: "Creative Director, Paris",
  },
  {
    quote:
      "Golden Dusk replaced three bottles on my shelf. Warm, quiet, and somehow expensive without trying.",
    name: "Mateo Rivas",
    role: "Fragrance Collector, Madrid",
  },
  {
    quote:
      "The house understands restraint. Saffron Mirage lingers for hours yet never takes over a room.",
    name: "Hana Veldt",
    role: "Beauty Editor, Antwerp",
  },
  {
    quote:
      "I wear Lune Blanche to work and Amber Solace at night. Both feel like mine, which is the whole point.",
    name: "Priya Nair",
    role: "Architect, London",
  },
];

export const boutique = {
  address: "14 Rue des Ombres, 75004 Paris",
  hours: "Tuesday to Saturday, 11:00 to 19:00",
  email: "atelier@elunor.example",
  phone: "+33 1 84 27 19 06",
};

export const nav: { label: string; href: string }[] = [
  { label: "Collection", href: "/collection" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const journalPosts: {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  seed: string;
}[] = [
  {
    slug: "reading-a-fragrance-pyramid",
    title: "How to read a fragrance pyramid",
    category: "Notes",
    excerpt:
      "Top, heart, and base are not a recipe. They are a timeline. Here is how a scent unfolds across an evening.",
    seed: "journal-pyramid",
  },
  {
    slug: "the-art-of-scent-layering",
    title: "The quiet art of scent layering",
    category: "Ritual",
    excerpt:
      "Two fragrances, worn together, become a third. A short guide to building something that is only yours.",
    seed: "journal-layering",
  },
  {
    slug: "why-oud-endures",
    title: "Why oud endures",
    category: "Ingredients",
    excerpt:
      "The most storied note in perfumery, and why a few grams of resin can carry an entire house.",
    seed: "journal-oud",
  },
];
