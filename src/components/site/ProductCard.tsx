import { Link } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";
import { toast } from "sonner";
import { formatPrice, useShop } from "@/lib/shop-store";
import type { Product } from "@/data/catalog";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const wished = isWishlisted(product.id);

  return (
    <div className="card-cozy group relative overflow-hidden">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="block"
        aria-label={product.name}
      >
        <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-muted">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.discount ? (
            <span className="absolute top-3 left-3 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground">
              {product.discount}% off
            </span>
          ) : null}
          {product.stock === 0 && (
            <span className="absolute inset-x-0 bottom-0 bg-background/85 py-1.5 text-center text-xs text-muted-foreground">
              Sold out — restocking soon
            </span>
          )}
        </div>
      </Link>

      <button
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        onClick={() => {
          toggleWishlist(product.id);
          toast(wished ? "Removed from wishlist" : "Saved to your wishlist");
        }}
        className="absolute top-3 right-3 rounded-full bg-background/90 p-2 shadow-sm transition-colors hover:bg-blush/70"
      >
        <Heart
          className={cn("h-4 w-4", wished && "animate-heart-pop fill-primary text-primary")}
        />
      </button>

      <div className="space-y-2 p-4">
        <Link to="/product/$id" params={{ id: product.id }}>
          <h3 className="line-clamp-1 text-sm font-medium">{product.name}</h3>
        </Link>
        <p className="line-clamp-2 text-xs text-muted-foreground">{product.description}</p>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-clay text-clay" />
          {product.rating}
          <span className="opacity-60">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">{formatPrice(product.price)}</span>
          {product.originalPrice ? (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          ) : null}
        </div>
        <button
          disabled={product.stock === 0}
          onClick={() => {
            addToCart(product.id, 1, product.variants[0]);
            toast.success(`${product.name} added to your basket`);
          }}
          className="mt-1 w-full rounded-full bg-secondary py-2 text-xs font-medium text-secondary-foreground transition-colors hover:bg-blush disabled:opacity-50"
        >
          {product.stock === 0 ? "Sold out" : "Add to Basket"}
        </button>
      </div>
    </div>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
      {items.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
