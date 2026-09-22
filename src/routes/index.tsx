import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Package, Sparkles, Truck } from "lucide-react";
import hero from "@/assets/hero.jpg";
import founder from "@/assets/founder.jpg";
import story1 from "@/assets/story-1.jpg";
import story2 from "@/assets/story-2.jpg";
import { categories, dealProducts, products, blogPosts } from "@/data/catalog";
import { ProductGrid } from "@/components/site/ProductCard";
import { Section } from "@/components/site/PageHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LoopOwl — Handmade Crochet Keychains, Bouquets & Gifts" },
      {
        name: "description",
        content:
          "Cozy handmade crochet from LoopOwl: keychains, forever flower bouquets, bag charms, desk pots and DIY kits. Made by hand, delivered across India.",
      },
      { property: "og:title", content: "LoopOwl — Handmade Crochet Gifts" },
      {
        property: "og:description",
        content: "Cute, cozy, handmade crochet pieces made one loop at a time.",
      },
    ],
  }),
  component: Index,
});

const bestsellers = products.filter((p) => p.popularity > 80).slice(0, 8);
const newArrivals = [...products]
  .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
  .slice(0, 4);

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-20 lg:px-8">
          <div className="animate-soft-in">
            <p className="text-xs tracking-[0.22em] text-primary uppercase">
              Handmade in small batches
            </p>
            <h1 className="mt-4 text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
              Little loops,
              <br />
              made with love.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              LoopOwl is a tiny crochet studio. We make keychains, forever bouquets, bag charms
              and desk blooms — each one stitched by hand, no two quite the same.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Shop all products
              </Link>
              <Link
                to="/about"
                className="rounded-full border border-border bg-card px-6 py-3 text-sm font-medium transition-colors hover:bg-blush/50"
              >
                Our story
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-cozy)]">
            <img
              src={hero}
              alt="Handmade crochet owl keychain, flowers and pastel yarn on linen"
              width={1600}
              height={1104}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="border-y border-border bg-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Heart, title: "Handmade", text: "Every stitch by hand" },
            { icon: Truck, title: "PAN India", text: "Delivered to your door" },
            { icon: Package, title: "Gift ready", text: "Wrapped with a note" },
            { icon: Sparkles, title: "Forever flowers", text: "They never wilt" },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="rounded-full bg-blush/60 p-2.5 text-blush-foreground">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium">{title}</p>
                <p className="text-xs text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <Section
        title="Shop by category"
        subtitle="Eight little collections, all made in the same cozy corner."
        action={
          <Link to="/categories" className="text-sm text-primary hover:underline">
            View all
          </Link>
        }
      >
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="card-cozy group overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-t-2xl bg-muted">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-medium">{c.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Bestsellers */}
      <Section
        title="Loved by everyone"
        subtitle="Our most-hugged pieces this season."
        action={
          <Link to="/shop" className="text-sm text-primary hover:underline">
            Shop all
          </Link>
        }
      >
        <ProductGrid items={bestsellers} />
      </Section>

      {/* Deals */}
      <div className="bg-cream">
        <Section
          title="Deals of the day"
          subtitle="A few favourites at a softer price."
          action={
            <Link to="/deals" className="text-sm text-primary hover:underline">
              All deals
            </Link>
          }
        >
          <ProductGrid items={dealProducts.slice(0, 4)} />
        </Section>
      </div>

      {/* New arrivals */}
      <Section title="Fresh off the hook" subtitle="Just finished, still warm.">
        <ProductGrid items={newArrivals} />
      </Section>

      {/* Founder */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-border">
            <img
              src={founder}
              alt="The founder of LoopOwl crocheting"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs tracking-[0.22em] text-primary uppercase">The maker</p>
            <h2 className="mt-3 text-3xl">Hi, I'm the hands behind LoopOwl</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              LoopOwl started with one stubborn ball of yarn and a very wonky owl. What began as a
              late-night hobby slowly turned into a small studio — and every single order still
              passes through my hands before it reaches yours.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              I make in small batches, choose soft cotton, and tuck a tiny owl into every parcel.
              Thank you for letting handmade things into your home.
            </p>
            <Link
              to="/about"
              className="mt-7 inline-block rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Read the full story
            </Link>
          </div>
        </div>
      </section>

      {/* Stories */}
      <Section
        title="From the journal"
        subtitle="Crochet history, tips and behind-the-scenes."
        action={
          <Link to="/stories" className="text-sm text-primary hover:underline">
            All stories
          </Link>
        }
      >
        <div className="grid gap-5 sm:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              to="/stories/$slug"
              params={{ slug: post.slug }}
              className="card-cozy group overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-t-2xl bg-muted">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-[11px] tracking-wide text-primary uppercase">{post.category}</p>
                <h3 className="mt-2 text-base">{post.title}</h3>
                <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{post.excerpt}</p>
                <p className="mt-3 text-[11px] text-muted-foreground">
                  {post.date} · {post.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Instagram */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-blush/40 p-8 text-center sm:p-12">
          <h2 className="text-2xl sm:text-3xl">Follow along @loopowl.in</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            Works in progress, tiny finished things, and far too many pictures of yarn.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[story1, story2, story1, story2].map((img, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-2xl">
                <img
                  src={img}
                  alt="LoopOwl handmade crochet"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
          <a
            href="https://www.instagram.com/loopowl.in/"
            target="_blank"
            rel="noreferrer noopener"
            className="mt-8 inline-block rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Visit our Instagram
          </a>
        </div>
      </section>
    </>
  );
}
