export interface Collection {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
}

export const collections: Collection[] = [
  {
    id: "founding",
    year: "1972",
    title: "Y'S TOKYO",
    subtitle: "The first company collection",
    description:
      "Yohji Yamamoto founded Y's in Tokyo in 1972 with pattern-maker Yukiko Sato. The line launched in 1977 with a show at the Roppongi Jun Gallery.",
    detail:
      "Before his own label, Yamamoto studied law at Keio University and then fashion at Bunka Fukusoi Gakuin. He went to Paris in 1977 to show Y's and returned in 1981 with Yohji Yamamoto ready-to-wear.",
  },
  {
    id: "paris-1981",
    year: "1981",
    title: "PARIS DEBUT",
    subtitle: "Black shock",
    description:
      "Yamamoto and Rei Kawakubo of Comme des Garcons showed in Paris in October 1981. The press called it 'Hiroshima chic' because of the black, asymmetrical, oversized silhouettes.",
    detail:
      "Both designers came from Tokyo with collections that ignored Western ideas of sexy. The clothes were deliberately anti-luxury: raw edges, black-on-black, destroyed finishing. It changed Paris fashion.",
  },
  {
    id: "y3",
    year: "2002",
    title: "Y-3",
    subtitle: "Sport meets avant-garde",
    description:
      "Adidas and Yohji Yamamoto launched Y-3 in 2002. It was the first serious collaboration between a high-fashion designer and a sportswear company.",
    detail:
      "The name came from Yohji plus the three Adidas stripes. Y-3 merged running shoe tech with Yamamoto's draped, dark silhouette. It became a blueprint for every luxury-sportswear partnership after it.",
  },
  {
    id: "costume-national",
    year: "2015",
    title: "COSTUME NATIONAL ERA",
    subtitle: "Private equity chapter",
    description:
      "In 2015 Yamamoto's main company took control of the Italian brand Costume National, renaming it CN by Yohji Yamamoto. The partnership was short-lived.",
    detail:
      "The move came during financial pressure on the Yohji Yamamoto group. By 2016 the company refocused on its core lines: Yohji Yamamoto, Y's, Y-3, and Ground Y.",
  },
];

export interface Line {
  id: string;
  name: string;
  tagline: string;
  color: string;
  origin: string;
  craft: string;
  description: string;
  crest: string;
}

export const lines: Line[] = [
  {
    id: "yohji-yamamoto",
    name: "Yohji Yamamoto",
    tagline: "The main line",
    color: "#0a0a0a",
    origin: "Tokyo / Paris",
    craft: "Hand-finishing",
    description:
      "The signature ready-to-wear line. Black dominates. Silhouettes are oversized, asymmetric, and draped. Tailoring is precise but the effect looks effortless.",
    crest: "YY",
  },
  {
    id: "ys",
    name: "Y's",
    tagline: "Where it started",
    color: "#4a4a4a",
    origin: "Tokyo",
    craft: "Pattern cutting",
    description:
      "Y's is the first line, founded in 1972. It is more accessible than the main line but keeps the same intellectual approach to volume and fabric.",
    crest: "Y's",
  },
  {
    id: "y3",
    name: "Y-3",
    tagline: "Sportswear redefined",
    color: "#1a1a1a",
    origin: "Herzogenaurach / Tokyo",
    craft: "Technical fabric",
    description:
      "The Adidas collaboration. Sneakers, track jackets, and performance pieces filtered through Yamamoto's black, minimal eye.",
    crest: "Y-3",
  },
  {
    id: "ground-y",
    name: "Ground Y",
    tagline: "Youth archive",
    color: "#6b6b6b",
    origin: "Tokyo",
    craft: "Re-edition",
    description:
      "Launched in 2017 as a diffusion line. Ground Y reworks archive silhouettes for younger buyers and collaborates with anime, music, and street brands.",
    crest: "GY",
  },
];

export interface Artisan {
  id: string;
  name: string;
  role: string;
  line: string;
  quote: string;
  color: string;
  alias: string;
}

export const artisans: Artisan[] = [
  {
    id: "yohji",
    name: "Yohji Yamamoto",
    role: "Founder / Designer",
    line: "Yohji Yamamoto",
    quote: "Black is modest and arrogant at the same time. Black is lazy and easy but mysterious. But above all black says this: I don't bother you, don't bother me.",
    color: "#0a0a0a",
    alias: "The Master",
  },
  {
    id: "pattern-makers",
    name: "Atelier Team",
    role: "Pattern Makers",
    line: "Y's",
    quote: "I do not design silhouettes. I make the fabric decide the shape.",
    color: "#4a4a4a",
    alias: "The Drapers",
  },
  {
    id: "tailors",
    name: "Tokyo Tailors",
    role: "Master Tailors",
    line: "Yohji Yamamoto",
    quote: "A Yohji jacket looks unfinished because the finishing is hidden inside. The outside is calm. The inside is complex.",
    color: "#1a1a1a",
    alias: "The Inside Hands",
  },
  {
    id: "adidas-team",
    name: "Adidas Team",
    role: "Sportswear Engineers",
    line: "Y-3",
    quote: "Y-3 proved that performance fabric could carry philosophy.",
    color: "#6b6b6b",
    alias: "The Technicians",
  },
];
