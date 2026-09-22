import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Heart, Minus, Plus, Star, Truck } from "lucide-react";
import { toast } from "sonner";
import { categoryName, getProduct, relatedProducts } from "@/data/catalog";
import { formatPrice, useShop } from "@/lib/shop-store";
import { ProductGrid } from "@/components/site/ProductCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product not found — LoopOwl" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    return {
      meta: [
        { title: `${product.name} — LoopOwl` },
        { name: "description", content: product.description },
        { property: "og:title", content: `${product.name} — LoopOwl` },
        { property: "og:description", content: product.description },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [image, setImage] = useState(0);
  const [variant, setVariant] = useState(product.variants[0]);
  const [qty, setQty] = useState(1);
  const wished = isWishlisted(product.id);

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-6 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>{" "}
          /{" "}
          <Link
            to="/category/$slug"
            params={{ slug: product.category }}
            className="hover:text-primary"
          >
            {categoryName(product.category)}
          </Link>{" "}
          / <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="aspect-square overflow-hidden rounded-3xl border border-border bg-muted">
              <img
                src={product.images[image]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImage(i)}
                  className={cn(
                    "h-20 w-20 overflow-hidden rounded-2xl border-2 transition-colors",
                    i === image ? "border-primary" : "border-border",
                  )}
                >
                  <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl">{product.name}</h1>
            <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="h-4 w-4 fill-clay text-clay" />
              {product.rating} · {product.reviews} reviews
            </div>

            <div className="mt-5 flex items-end gap-3">
              <span className="text-3xl">{formatPrice(product.price)}</span>
              {product.originalPrice ? (
                <>
                  <span className="pb-1 text-sm text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="mb-1 rounded-full bg-sage px-2.5 py-1 text-xs font-medium text-sage-foreground">
                    {product.discount}% off
                  </span>
                </>
              ) : null}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {product.longDescription}
            </p>

            <div className="mt-7">
              <p className="text-sm font-medium">Colour / variant</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v}
                    onClick={() => setVariant(v)}
                    className={cn(
                      "rounded-full border border-border px-4 py-2 text-xs transition-colors",
                      v === variant ? "bg-primary text-primary-foreground" : "bg-card hover:bg-blush/50",
                    )}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-5 text-xs">
              {product.stock === 0 ? (
                <span className="text-primary">Sold out — restocking soon</span>
              ) : product.stock < 6 ? (
                <span className="text-primary">Only {product.stock} left — made in small batches</span>
              ) : (
                <span className="text-sage-foreground">In stock, ready to ship</span>
              )}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-border">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-3"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                  className="p-3"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                disabled={product.stock === 0}
                onClick={() => {
                  addToCart(product.id, qty, variant);
                  toast.success(`${product.name} added to your basket`);
                }}
                className="flex-1 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
              >
                Add to Basket
              </button>
              <button
                aria-label="Add to wishlist"
                onClick={() => {
                  toggleWishlist(product.id);
                  toast(wished ? "Removed from wishlist" : "Saved to your wishlist");
                }}
                className="rounded-full border border-border p-3.5 transition-colors hover:bg-blush/50"
              >
                <Heart className={cn("h-5 w-5", wished && "fill-primary text-primary")} />
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-2xl bg-cream px-4 py-3 text-xs text-muted-foreground">
              <Truck className="h-4 w-4" />
              Free delivery on orders above ₹999 · Ships in 2–4 days
            </div>

            <Accordion type="single" collapsible className="mt-7">
              <AccordionItem value="details">
                <AccordionTrigger className="text-sm">Size & materials</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {product.dimensions}. Made with {product.materials}.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="care">
                <AccordionTrigger className="text-sm">Care instructions</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {product.careInstructions}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="shipping">
                <AccordionTrigger className="text-sm">Shipping & returns</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  Handmade pieces are prepared within 1–2 days and delivered across India in 2–6
                  days. Returns accepted within 7 days if the item arrives damaged.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="mb-6 text-2xl">You may also love</h2>
          <ProductGrid items={relatedProducts(product, 4)} />
        </section>
      </div>
    </>
  );
}
