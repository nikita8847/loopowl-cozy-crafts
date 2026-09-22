import { useMemo, useState } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { categories, products, type CategorySlug } from "@/data/catalog";
import { ProductGrid } from "@/components/site/ProductCard";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = categories.find((c) => c.slug === params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Category not found — LoopOwl" }, { name: "robots", content: "noindex" }] };
    }
    const { category } = loaderData;
    return {
      meta: [
        { title: `${category.name} — Handmade Crochet | LoopOwl` },
        { name: "description", content: category.description },
        { property: "og:title", content: `${category.name} — LoopOwl` },
        { property: "og:description", content: category.description },
      ],
    };
  },
  component: CategoryPage,
});

type Sort = "popular" | "price-low" | "price-high" | "rating";

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const [sort, setSort] = useState<Sort>("popular");

  const list = useMemo(() => {
    const filtered = products.filter((p) => p.category === (category.slug as CategorySlug));
    const sorted = [...filtered];
    if (sort === "popular") sorted.sort((a, b) => b.popularity - a.popularity);
    if (sort === "price-low") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-high") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [category.slug, sort]);

  return (
    <>
      <PageHeader eyebrow="Collection" title={category.name} subtitle={category.description} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <span className="text-sm text-muted-foreground">{list.length} items</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-full border border-border bg-background px-4 py-2 text-sm"
          >
            <option value="popular">Most loved</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Best rated</option>
          </select>
        </div>
        <ProductGrid items={list} />
      </div>
    </>
  );
}
