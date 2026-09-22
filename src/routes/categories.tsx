import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, products } from "@/data/catalog";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Crochet Categories — LoopOwl" },
      {
        name: "description",
        content:
          "Explore LoopOwl collections: keychains, bouquets, bag charms, desk pots, flowers, hair accessories, DIY kits and accessories.",
      },
      { property: "og:title", content: "Crochet Categories — LoopOwl" },
      {
        property: "og:description",
        content: "Eight handmade crochet collections to browse.",
      },
    ],
  }),
  component: Categories,
});

function Categories() {
  return (
    <>
      <PageHeader
        eyebrow="Collections"
        title="Categories"
        subtitle="Eight little collections, all made in the same cozy corner."
      />
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {categories.map((c) => {
          const count = products.filter((p) => p.category === c.slug).length;
          return (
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
              <div className="p-5">
                <h2 className="text-lg">{c.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
                <p className="mt-3 text-xs text-primary">{count} products</p>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
