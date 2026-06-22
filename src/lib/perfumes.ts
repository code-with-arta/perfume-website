export type Notes = {
  top: string[];
  heart: string[];
  base: string[];
};

export type Perfume = {
  slug: string;
  name: string;
  tagline: string;
  family: string;
  mood: string;
  notes: Notes;
  description: string;
  story: string;
  price: number;
  volume: string;
  seed: string;
  featured: boolean;
};

export const perfumes: Perfume[] = [
  {
    slug: "noir-velvet",
    name: "Noir Velvet",
    tagline: "Warm spice, soft rose, deep oud.",
    family: "Oriental · Woody",
    mood: "Mysterious, confident, expensive.",
    notes: {
      top: ["Bergamot", "Black Pepper"],
      heart: ["Rose", "Saffron"],
      base: ["Oud", "Amber", "Musk"],
    },
    description:
      "A dark and elegant fragrance with warm spice, soft rose, and deep oud. Noir Velvet feels mysterious, confident, and expensive.",
    story:
      "Built around oud aged in amber, Noir Velvet opens sharp with pepper then settles into a low, smoky warmth that lingers long after the room has emptied.",
    price: 245,
    volume: "50ml",
    seed: "noir-velvet",
    featured: true,
  },
  {
    slug: "golden-dusk",
    name: "Golden Dusk",
    tagline: "Sweet, creamy, golden-hour calm.",
    family: "Amber · Gourmand",
    mood: "Warm, smooth, unhurried.",
    notes: {
      top: ["Mandarin", "Neroli"],
      heart: ["Jasmine", "Honey"],
      base: ["Vanilla", "Sandalwood", "Tonka Bean"],
    },
    description:
      "A warm golden scent inspired by sunset light. Sweet, creamy, and smooth, made for calm evenings and luxury moments.",
    story:
      "Honey and tonka melt into sandalwood like the last light of the day. Golden Dusk is the scent of a long exhale.",
    price: 210,
    volume: "50ml",
    seed: "golden-dusk",
    featured: true,
  },
  {
    slug: "lune-blanche",
    name: "Lune Blanche",
    tagline: "Clean, soft, quietly luminous.",
    family: "Floral · Musk",
    mood: "Elegant, fresh, everyday luxury.",
    notes: {
      top: ["Pear", "White Tea"],
      heart: ["Iris", "Lily"],
      base: ["White Musk", "Cashmere Wood"],
    },
    description:
      "A clean and soft fragrance with a bright, minimal feeling. Lune Blanche is elegant, fresh, and perfect for everyday luxury.",
    story:
      "Iris over cashmere wood, lit by a sliver of pear. Lune Blanche wears like moonlight on skin, present but never loud.",
    price: 195,
    volume: "50ml",
    seed: "lune-blanche",
    featured: false,
  },
  {
    slug: "saffron-mirage",
    name: "Saffron Mirage",
    tagline: "Spiced saffron, soft leather, smoke.",
    family: "Oriental · Leather",
    mood: "Powerful, artistic, unforgettable.",
    notes: {
      top: ["Saffron", "Cardamom"],
      heart: ["Rose", "Leather"],
      base: ["Patchouli", "Amberwood", "Oud"],
    },
    description:
      "A bold oriental fragrance with spicy saffron, soft leather, and smoky depth. Powerful, artistic, and unforgettable.",
    story:
      "Saffron and leather braided through oud. Saffron Mirage is a statement worn close, dramatic without ever shouting.",
    price: 265,
    volume: "50ml",
    seed: "saffron-mirage",
    featured: true,
  },
  {
    slug: "midnight-fig",
    name: "Midnight Fig",
    tagline: "Fruity-woody with a dark twist.",
    family: "Woody · Fruity",
    mood: "Creative, stylish, slightly addictive.",
    notes: {
      top: ["Fig", "Blackcurrant"],
      heart: ["Violet", "Cedar"],
      base: ["Dark Vanilla", "Musk", "Vetiver"],
    },
    description:
      "A modern fruity-woody perfume with a dark twist. Midnight Fig feels creative, stylish, and slightly addictive.",
    story:
      "Green fig and blackcurrant over vetiver and dark vanilla. Midnight Fig is a fruit picked after dark, shadowed and sweet.",
    price: 220,
    volume: "50ml",
    seed: "midnight-fig",
    featured: false,
  },
  {
    slug: "amber-solace",
    name: "Amber Solace",
    tagline: "Calm, rich, intimate amber.",
    family: "Amber · Balsamic",
    mood: "Comfort with elegance.",
    notes: {
      top: ["Pink Pepper", "Orange Blossom"],
      heart: ["Labdanum", "Rosewood"],
      base: ["Amber", "Benzoin", "Soft Vanilla"],
    },
    description:
      "A warm amber fragrance that feels calm, rich, and intimate. Amber Solace is made for people who love comfort with elegance.",
    story:
      "Labdanum and benzoin wrapped in soft vanilla. Amber Solace is the scent of a cashmere coat in winter, close and forgiving.",
    price: 230,
    volume: "50ml",
    seed: "amber-solace",
    featured: false,
  },
];

export function getPerfume(slug: string): Perfume | undefined {
  return perfumes.find((p) => p.slug === slug);
}

export const featuredPerfumes = perfumes.filter((p) => p.featured);

export function formatPrice(value: number) {
  return `$${value}`;
}
