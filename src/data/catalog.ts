import keychains from "@/assets/cat-keychains.jpg";
import bouquets from "@/assets/cat-bouquets.jpg";
import charms from "@/assets/cat-charms.jpg";
import pots from "@/assets/cat-pots.jpg";
import flowers from "@/assets/cat-flowers.jpg";
import hair from "@/assets/cat-hair.jpg";
import diy from "@/assets/cat-diy.jpg";
import accessories from "@/assets/cat-accessories.jpg";
import story1 from "@/assets/story-1.jpg";
import story2 from "@/assets/story-2.jpg";

export type CategorySlug =
  | "keychains"
  | "bouquets"
  | "bag-charms"
  | "desk-pots"
  | "flowers"
  | "hair-accessories"
  | "diy-kits"
  | "accessories";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  category: CategorySlug;
  price: number;
  originalPrice?: number;
  discount?: number;
  images: string[];
  variants: string[];
  stock: number;
  dimensions: string;
  materials: string;
  careInstructions: string;
  rating: number;
  reviews: number;
  createdAt: string;
  popularity: number;
  deal?: boolean;
}

export const categories: Category[] = [
  {
    slug: "keychains",
    name: "Crochet Keychains",
    description: "Tiny companions for your keys, bags and pencil cases.",
    image: keychains,
  },
  {
    slug: "bouquets",
    name: "Crochet Bouquets",
    description: "Flower bouquets that never wilt, wrapped by hand.",
    image: bouquets,
  },
  {
    slug: "bag-charms",
    name: "Bag Charms",
    description: "Soft little charms for totes, backpacks and handbags.",
    image: charms,
  },
  {
    slug: "desk-pots",
    name: "Desk Flower Pots",
    description: "Mini potted blooms to keep your desk smiling.",
    image: pots,
  },
  {
    slug: "flowers",
    name: "Crochet Flowers",
    description: "Single stems and blooms, made one petal at a time.",
    image: flowers,
  },
  {
    slug: "hair-accessories",
    name: "Hair Accessories",
    description: "Pins, clips, clutches and scrunchies in pastel yarn.",
    image: hair,
  },
  {
    slug: "diy-kits",
    name: "DIY Kits",
    description: "Everything you need to make your own little loops.",
    image: diy,
  },
  {
    slug: "accessories",
    name: "Accessories",
    description: "Hooks, yarn, needles and markers for happy making.",
    image: accessories,
  },
];

export const categoryName = (slug: CategorySlug) =>
  categories.find((c) => c.slug === slug)?.name ?? slug;

const imageFor: Record<CategorySlug, string> = {
  keychains,
  bouquets,
  "bag-charms": charms,
  "desk-pots": pots,
  flowers,
  "hair-accessories": hair,
  "diy-kits": diy,
  accessories,
};

interface Seed {
  name: string;
  category: CategorySlug;
  price: number;
  originalPrice?: number;
  description: string;
  variants: string[];
  dimensions: string;
  materials: string;
  deal?: boolean;
  stock?: number;
}

const seeds: Seed[] = [
  {
    name: "Little Owl Keychain",
    category: "keychains",
    price: 349,
    originalPrice: 499,
    description: "Our signature owl, small enough to sit on your keys.",
    variants: ["Sky Blue", "Blush", "Cream"],
    dimensions: "6 cm x 4 cm",
    materials: "100% cotton yarn, brass keyring, polyfill",
    deal: true,
  },
  {
    name: "Strawberry Sweetheart Keychain",
    category: "keychains",
    price: 299,
    description: "A juicy little berry that goes everywhere with you.",
    variants: ["Red", "Pink"],
    dimensions: "5 cm x 4 cm",
    materials: "100% cotton yarn, steel keyring",
  },
  {
    name: "Puffy Heart Keychain",
    category: "keychains",
    price: 279,
    originalPrice: 379,
    description: "A soft heart to carry a little love around.",
    variants: ["Cream", "Blush", "Sage"],
    dimensions: "5 cm x 5 cm",
    materials: "Cotton yarn, brass hardware",
    deal: true,
  },
  {
    name: "Daisy Bouquet — Mini",
    category: "bouquets",
    price: 899,
    originalPrice: 1199,
    description: "Seven hand-stitched daisies wrapped in kraft paper.",
    variants: ["Cream & Sage", "Blush Mix"],
    dimensions: "22 cm tall",
    materials: "Cotton yarn, floral wire, kraft wrap",
    deal: true,
  },
  {
    name: "Blush Rose Bouquet",
    category: "bouquets",
    price: 1499,
    description: "Eleven roses in soft pinks — a forever gift.",
    variants: ["Blush", "Dusty Rose"],
    dimensions: "30 cm tall",
    materials: "Cotton yarn, floral wire, satin ribbon",
  },
  {
    name: "Pastel Garden Bouquet",
    category: "bouquets",
    price: 1899,
    originalPrice: 2299,
    description: "A mixed bunch of blooms in every pastel we love.",
    variants: ["Pastel Mix"],
    dimensions: "32 cm tall",
    materials: "Cotton yarn, floral wire, kraft wrap",
  },
  {
    name: "Sleepy Cat Bag Charm",
    category: "bag-charms",
    price: 549,
    originalPrice: 699,
    description: "A dozing kitty that clips onto any tote handle.",
    variants: ["Pastel Stripe", "Cream"],
    dimensions: "9 cm x 8 cm",
    materials: "Cotton yarn, polyfill, gold clasp",
    deal: true,
  },
  {
    name: "Rainbow Cloud Charm",
    category: "bag-charms",
    price: 449,
    description: "A tiny cloud with a rainbow tail for grey days.",
    variants: ["Pastel Rainbow"],
    dimensions: "8 cm x 6 cm",
    materials: "Cotton yarn, polyfill, lobster clasp",
  },
  {
    name: "Bunny Buddy Charm",
    category: "bag-charms",
    price: 599,
    description: "Long ears, soft cheeks, endless cuteness.",
    variants: ["Cream", "Lilac"],
    dimensions: "10 cm x 5 cm",
    materials: "Cotton yarn, polyfill, gold clasp",
  },
  {
    name: "Tulip Desk Pot",
    category: "desk-pots",
    price: 799,
    originalPrice: 999,
    description: "Six pastel tulips in a hand-crocheted pot.",
    variants: ["Pastel Mix", "Pink & Cream"],
    dimensions: "18 cm tall, 8 cm pot",
    materials: "Cotton yarn, floral wire, weighted base",
    deal: true,
  },
  {
    name: "Sunflower Desk Pot",
    category: "desk-pots",
    price: 849,
    description: "A pot of sunshine for the corner of your desk.",
    variants: ["Golden"],
    dimensions: "20 cm tall",
    materials: "Cotton yarn, floral wire, weighted base",
  },
  {
    name: "Succulent Trio Pot",
    category: "desk-pots",
    price: 949,
    description: "Three little plants that never need watering.",
    variants: ["Sage Mix"],
    dimensions: "12 cm tall",
    materials: "Cotton yarn, polyfill, ceramic pot",
  },
  {
    name: "Single Daisy Stem",
    category: "flowers",
    price: 149,
    description: "One daisy, made in an evening, kept for years.",
    variants: ["Cream", "Butter"],
    dimensions: "24 cm stem",
    materials: "Cotton yarn, floral wire",
  },
  {
    name: "Rose Stem",
    category: "flowers",
    price: 199,
    originalPrice: 249,
    description: "A classic rose with hand-shaped petals.",
    variants: ["Blush", "Ivory", "Dusty Red"],
    dimensions: "28 cm stem",
    materials: "Cotton yarn, floral wire",
    deal: true,
  },
  {
    name: "Lavender Sprig Set",
    category: "flowers",
    price: 349,
    description: "Three sprigs of lavender for a calm shelf.",
    variants: ["Lilac"],
    dimensions: "26 cm stems",
    materials: "Cotton yarn, floral wire",
  },
  {
    name: "Flower Scrunchie",
    category: "hair-accessories",
    price: 249,
    originalPrice: 349,
    description: "A soft scrunchie with a little bloom on top.",
    variants: ["Blush", "Sage", "Sky"],
    dimensions: "One size",
    materials: "Cotton yarn, covered elastic",
    deal: true,
  },
  {
    name: "Petal Hair Clip Pair",
    category: "hair-accessories",
    price: 299,
    description: "Two flower clips that finish any braid.",
    variants: ["Cream", "Pastel Mix"],
    dimensions: "5 cm each",
    materials: "Cotton yarn, alloy clips",
  },
  {
    name: "Crochet Hair Clutch",
    category: "hair-accessories",
    price: 449,
    description: "A sturdy clutch wrapped in soft pastel stitches.",
    variants: ["Blush", "Ivory"],
    dimensions: "9 cm",
    materials: "Cotton yarn, metal clutch base",
  },
  {
    name: "Beginner Crochet Kit",
    category: "diy-kits",
    price: 1299,
    originalPrice: 1599,
    description: "Yarn, hooks and a friendly guide to your first loop.",
    variants: ["Pastel", "Earthy"],
    dimensions: "Box 20 x 15 x 6 cm",
    materials: "Cotton yarn, bamboo hooks, needles, booklet",
    deal: true,
  },
  {
    name: "Flower Making Kit",
    category: "diy-kits",
    price: 999,
    description: "Make six flowers and a mini bouquet at home.",
    variants: ["Spring", "Blush"],
    dimensions: "Box 18 x 14 x 5 cm",
    materials: "Cotton yarn, wire, hook, pattern cards",
  },
  {
    name: "Amigurumi Starter Kit",
    category: "diy-kits",
    price: 1499,
    description: "Everything to stitch your own tiny owl friend.",
    variants: ["Owl", "Bunny"],
    dimensions: "Box 22 x 16 x 7 cm",
    materials: "Cotton yarn, polyfill, hook, safety eyes",
  },
  {
    name: "Bamboo Hook Set",
    category: "accessories",
    price: 649,
    originalPrice: 799,
    description: "Eight smooth hooks that feel lovely in the hand.",
    variants: ["2mm–6mm"],
    dimensions: "15 cm each",
    materials: "Bamboo",
    deal: true,
  },
  {
    name: "Pastel Cotton Yarn Set",
    category: "accessories",
    price: 899,
    description: "Six balls of soft cotton in our house palette.",
    variants: ["Pastel Six", "Neutral Six"],
    dimensions: "50 g each",
    materials: "100% combed cotton",
  },
  {
    name: "Stitch Marker Jar",
    category: "accessories",
    price: 299,
    description: "Twenty little markers so you never lose your place.",
    variants: ["Pastel"],
    dimensions: "Jar 6 cm",
    materials: "Alloy, resin",
    stock: 0,
  },
];

const careInstructions =
  "Hand wash gently in cold water with mild soap. Reshape while damp and dry flat, away from direct sunlight. Keep away from pets who love yarn as much as we do.";

function buildProducts(): Product[] {
  const list: Product[] = [];
  // Three passes give a fuller catalogue for infinite scroll while keeping
  // every item a real, describable LoopOwl piece.
  const suffixes = ["", " — Duo Set", " — Gift Box"];
  suffixes.forEach((suffix, pass) => {
    seeds.forEach((seed, i) => {
      const price = Math.round((seed.price * (1 + pass * 0.6)) / 10) * 10;
      const originalPrice = seed.originalPrice
        ? Math.round((seed.originalPrice * (1 + pass * 0.6)) / 10) * 10
        : undefined;
      const image = imageFor[seed.category];
      list.push({
        id: `${seed.category}-${i + 1}${pass ? `-${pass + 1}` : ""}`,
        name: seed.name + suffix,
        description:
          pass === 0
            ? seed.description
            : pass === 1
              ? `${seed.description} Comes as a pair, tied with twine.`
              : `${seed.description} Boxed with a handwritten note.`,
        longDescription: `${seed.description} Each piece is crocheted by hand in small batches, so no two are exactly alike — tiny differences in stitch and shade are part of the charm. Made slowly, with good cotton and a lot of patience.`,
        category: seed.category,
        price,
        originalPrice,
        discount: originalPrice
          ? Math.round(((originalPrice - price) / originalPrice) * 100)
          : undefined,
        images: [image, imageFor[seed.category], story1],
        variants: seed.variants,
        stock: seed.stock === 0 ? 0 : 4 + ((i * 3 + pass) % 20),
        dimensions: seed.dimensions,
        materials: seed.materials,
        careInstructions,
        rating: Math.round((4.3 + ((i + pass) % 7) * 0.1) * 10) / 10,
        reviews: 12 + ((i * 7 + pass * 5) % 140),
        createdAt: new Date(2026, 7 - pass, 28 - i).toISOString(),
        popularity: 100 - i * 2 - pass * 8,
        deal: pass === 0 && seed.deal,
      });
    });
  });
  return list;
}

export const products: Product[] = buildProducts();

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const dealProducts = products.filter((p) => p.deal);

export const relatedProducts = (product: Product, count = 4) => {
  const near: CategorySlug[] = ["flowers", "bouquets", "desk-pots", "bag-charms"];
  const pool = products.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category ||
        (near.includes(product.category) && near.includes(p.category))),
  );
  return pool.slice(0, count);
};

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  body: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "a-short-history-of-crochet",
    title: "A Short, Soft History of Crochet",
    category: "Crochet History",
    excerpt:
      "From 19th century lace parlours to pastel bag charms — how one hook travelled the world.",
    image: story2,
    date: "12 August 2026",
    readTime: "6 min read",
    body: [
      "Crochet as we know it appears in the early 1800s, though the idea of pulling loops through loops is far older than any pattern book. What made it spread was how little it asked for: one hook, one length of yarn, and a pair of hands with time.",
      "In Ireland, crochet lace became a livelihood for entire villages. Families worked by lamplight, copying motifs from memory and inventing new ones when memory failed. Much of what we call traditional today began as somebody improvising.",
      "That is still the nicest thing about crochet. A pattern is only a suggestion. Change the yarn, change the hook, change your mind halfway — the fabric forgives you.",
    ],
  },
  {
    slug: "how-a-bouquet-is-made",
    title: "How One Bouquet Takes Three Days",
    category: "Behind the Scenes",
    excerpt: "A petal-by-petal look at what actually goes into a LoopOwl flower bouquet.",
    image: story1,
    date: "2 August 2026",
    readTime: "5 min read",
    body: [
      "Every bouquet starts as a pile of separate petals. We crochet them in batches, sort them by shade, and only then decide which flowers they will become.",
      "Stems are wrapped in yarn by hand, which is the slowest part and the one nobody notices. It is also the part that decides whether a bouquet stands up straight for years.",
      "The last step is arranging. We move stems around for far longer than is sensible, until the bunch looks like it grew that way.",
    ],
  },
  {
    slug: "five-beginner-mistakes",
    title: "Five Beginner Mistakes (We Made All of Them)",
    category: "Crochet Tips",
    excerpt: "Curling edges, tight stitches and the mystery of the disappearing row.",
    image: story1,
    date: "24 July 2026",
    readTime: "4 min read",
    body: [
      "Tension first. Most beginner trouble is simply gripping too tightly. Loosen your grip and half your problems leave with it.",
      "Count your stitches at the end of every row for the first week. After that you will feel when one has gone missing.",
      "Finally: finish something small. A single flower finished teaches more than a blanket abandoned.",
    ],
  },
  {
    slug: "designing-in-pastels",
    title: "Why We Design in Pastels",
    category: "Design Inspiration",
    excerpt: "On choosing colours that feel like morning light rather than a highlighter.",
    image: story2,
    date: "10 July 2026",
    readTime: "3 min read",
    body: [
      "Pastels are often called soft, but they are actually quite demanding. Get one shade wrong and the whole palette turns chalky.",
      "We build every collection around a cream base, then add two pinks, one sage and one sky. The cream does the calming so the colours can be playful.",
      "The test is simple: does it look good on a desk at 7am? If yes, it goes into production.",
    ],
  },
  {
    slug: "stories-behind-the-owl",
    title: "The Story Behind the Owl",
    category: "LoopOwl Stories",
    excerpt: "Why a small round owl ended up on everything we make.",
    image: story2,
    date: "28 June 2026",
    readTime: "3 min read",
    body: [
      "The first owl was a mistake — an amigurumi ball that refused to become a bunny. We added two eyes and a beak, and it looked far happier as an owl.",
      "Owls stay up late, which is when most crochet actually happens. It felt like the honest choice for a name.",
      "Now there is a tiny owl tucked into almost every LoopOwl order, whether you asked for one or not.",
    ],
  },
  {
    slug: "gifting-handmade",
    title: "The Case for Gifting Handmade",
    category: "Handmade Stories",
    excerpt: "What people actually keep, years after the occasion.",
    image: story1,
    date: "14 June 2026",
    readTime: "4 min read",
    body: [
      "Handmade gifts carry time in them. The receiver can feel that somebody sat with this for hours, and that is rarer than anything you can buy quickly.",
      "They also last. A crochet bouquet outlives fresh flowers by about a decade, and it never needs water.",
      "Our most repeated customer request is a bouquet in someone's wedding colours. We love those orders most.",
    ],
  },
];

export interface Tutorial {
  slug: string;
  title: string;
  difficulty: "Beginner" | "Easy" | "Intermediate";
  time: string;
  description: string;
  image: string;
  steps: string[];
}

export const tutorials: Tutorial[] = [
  {
    slug: "simple-crochet-flower",
    title: "How to Make a Simple Crochet Flower",
    difficulty: "Beginner",
    time: "20 mins",
    description: "Five petals, one magic ring, and your first finished bloom.",
    image: story1,
    steps: [
      "Make a magic ring and work 10 double crochet into it.",
      "Pull the ring closed and join with a slip stitch.",
      "For each petal: chain 3, work 3 double crochet into the next stitch, chain 3, slip stitch.",
      "Repeat until you have five petals, fasten off and weave in the ends.",
    ],
  },
  {
    slug: "magic-ring",
    title: "The Magic Ring, Finally Explained",
    difficulty: "Beginner",
    time: "10 mins",
    description: "The one technique that makes every amigurumi look neat.",
    image: story2,
    steps: [
      "Loop the yarn over your fingers and cross the tail behind.",
      "Insert the hook under the front strand and pull up a loop.",
      "Chain one to secure, then work your stitches into the ring.",
      "Pull the tail firmly to close the hole completely.",
    ],
  },
  {
    slug: "even-tension",
    title: "Getting Even Tension",
    difficulty: "Easy",
    time: "15 mins",
    description: "Stop your rows from curling and your stitches from squeezing.",
    image: story1,
    steps: [
      "Hold the yarn over your index finger rather than gripping it.",
      "Work a 20-stitch swatch and measure it every five rows.",
      "Change hook size before changing your grip.",
      "Block the swatch and compare — tension often fixes itself with steam.",
    ],
  },
  {
    slug: "owl-keychain",
    title: "Make Your Own Owl Keychain",
    difficulty: "Intermediate",
    time: "45 mins",
    description: "Our signature little owl, stitch by stitch.",
    image: story2,
    steps: [
      "Work a magic ring and increase for four rounds to form the body.",
      "Work even for five rounds, then stuff lightly with polyfill.",
      "Decrease to close, then add wings, eyes and a small beak.",
      "Attach the keyring with a short chain loop at the top.",
    ],
  },
  {
    slug: "wrapping-stems",
    title: "Wrapping Flower Stems Neatly",
    difficulty: "Easy",
    time: "12 mins",
    description: "The trick behind bouquets that stand up straight.",
    image: story1,
    steps: [
      "Cut floral wire slightly longer than your intended stem.",
      "Secure the yarn end with a dab of craft glue.",
      "Wrap at a shallow angle with steady, overlapping turns.",
      "Finish under a leaf so the join disappears.",
    ],
  },
  {
    slug: "reading-patterns",
    title: "Reading a Crochet Pattern Without Panic",
    difficulty: "Beginner",
    time: "18 mins",
    description: "Decoding sc, dc, inc, dec and all those brackets.",
    image: story2,
    steps: [
      "Read the abbreviation key before the first row — always.",
      "Brackets mean repeat: [sc, inc] x 6 is one repeated pair, six times.",
      "The number at the end of a round is your stitch count. Check it.",
      "Mark the start of each round with a stitch marker.",
    ],
  },
];

export interface Order {
  id: string;
  date: string;
  amount: number;
  status:
    | "Order Placed"
    | "Processing"
    | "Handmade / Preparing"
    | "Shipped"
    | "Out for Delivery"
    | "Delivered";
  items: { name: string; image: string; qty: number }[];
}

export const sampleOrders: Order[] = [
  {
    id: "LO-24817",
    date: "2 September 2026",
    amount: 2148,
    status: "Out for Delivery",
    items: [
      { name: "Daisy Bouquet — Mini", image: bouquets, qty: 1 },
      { name: "Little Owl Keychain", image: keychains, qty: 2 },
    ],
  },
  {
    id: "LO-24610",
    date: "18 August 2026",
    amount: 1299,
    status: "Handmade / Preparing",
    items: [{ name: "Beginner Crochet Kit", image: diy, qty: 1 }],
  },
  {
    id: "LO-24102",
    date: "29 July 2026",
    amount: 1648,
    status: "Delivered",
    items: [
      { name: "Tulip Desk Pot", image: pots, qty: 1 },
      { name: "Flower Scrunchie", image: hair, qty: 2 },
    ],
  },
];

export const orderStatuses = [
  "Order Placed",
  "Processing",
  "Handmade / Preparing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
] as const;
