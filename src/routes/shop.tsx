import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { categories, products, type CategorySlug } from "@/data/catalog";
import { ProductGrid } from "@/components/site/ProductCard";
import { PageHeader } from "@/components/site/PageHeader";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All Handmade Crochet — LoopOwl" },
      {
        name: "description",
        content:
          "Browse every LoopOwl piece: crochet keychains, bouquets, bag charms, desk pots, hair accessories and DIY kits.",
      },
      { property: "og:title", content: "Shop All Handmade Crochet — LoopOwl" },
      {
        property: "og:description",
        content: "Every handmade LoopOwl piece in one place, filterable by category and price.",
      },
    ],
  }),
  component: Shop,
});

type Sort = "popular" | "new" | "price-low" | "price-high" | "rating";

const sorts: { value: Sort; label: string }[] = [
  { value: "popular", label: "Most loved" },
  { value: "new", label: "Newest" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "rating", label: "Best rated" },
];

function Shop() {
  const [active, setActive] = useState<CategorySlug | "all">("all");
  const [sort, setSort] = useState<Sort>("popular");
  const [maxPrice, setMaxPrice] = useState(3000);
  const [visible, setVisible] = useState(12);

  const list = useMemo(() => {
    const filtered = products.filter(
      (p) => (active === "all" || p.category === active) && p.price <= maxPrice,
    );
    const sorted = [...filtered];
    if (sort === "popular") sorted.sort((a, b) => b.popularity - a.popularity);
    if (sort === "new") sorted.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    if (sort === "price-low") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-high") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [active, sort, maxPrice]);

  return (
    <>
      <PageHeader
        eyebrow="The whole shelf"
        title="All Products"
        subtitle="Everything we make, in one cozy place."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          <Chip label="All" active={active === "all"} onClick={() => setActive("all")} />
          {categories.map((c) => (
            <Chip
              key={c.slug}
              label={c.name}
              active={active === c.slug}
              onClick={() => setActive(c.slug)}
            />
          ))}
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4">
          <label className="flex items-center gap-3 text-sm">
            Up to ₹{maxPrice.toLocaleString("en-IN")}
            <input
              type="range"
              min={100}
              max={3000}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-40 accent-[var(--primary)]"
            />
          </label>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground">{list.length} items</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-border bg-background px-4 py-2 text-sm"
            >
              {sorts.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {list.length === 0 ? (
          <p className="py-20 text-center text-sm text-muted-foreground">
            Nothing here yet — try a wider price range.
          </p>
        ) : (
          <>
            <ProductGrid items={list.slice(0, visible)} />
            {visible < list.length && (
              <div className="mt-10 text-center">
                <button
                  onClick={() => setVisible((v) => v + 12)}
                  className="rounded-full border border-border bg-card px-6 py-3 text-sm font-medium transition-colors hover:bg-blush/50"
                >
                  Load more
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

function Chip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border border-border px-4 py-2 text-xs transition-colors",
        active ? "bg-primary text-primary-foreground" : "bg-card hover:bg-blush/50",
      )}
    >
      {label}
    </button>
  );
}
