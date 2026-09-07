import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { products, categoryName } from "@/data/catalog";
import { formatPrice } from "@/lib/shop-store";

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const term = query.trim().toLowerCase();
  const results = term
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term) ||
            categoryName(p.category).toLowerCase().includes(term),
        )
        .slice(0, 6)
    : [];

  const go = (id: string) => {
    onOpenChange(false);
    setQuery("");
    navigate({ to: "/product/$productId", params: { productId: id } });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-3xl">
        <DialogHeader>
          <DialogTitle className="font-display text-lg">Find something cute</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try flowers, keychains, scrunchies…"
            className="h-11 rounded-full pl-9"
          />
        </div>

        <div className="max-h-80 overflow-y-auto">
          {term && results.length === 0 && (
            <div className="py-8 text-center">
              <p className="text-sm text-muted-foreground">
                No crochet magic found for that search.
              </p>
              <button
                onClick={() => {
                  onOpenChange(false);
                  navigate({ to: "/shop" });
                }}
                className="mt-3 text-sm font-medium text-primary underline underline-offset-4"
              >
                Explore all products
              </button>
            </div>
          )}
          <ul className="space-y-1">
            {results.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => go(p.id)}
                  className="flex w-full items-center gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-muted"
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    loading="lazy"
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{p.name}</span>
                    <span className="block text-xs text-muted-foreground">
                      {categoryName(p.category)}
                    </span>
                  </span>
                  <span className="text-sm">{formatPrice(p.price)}</span>
                </button>
              </li>
            ))}
          </ul>
          {!term && (
            <p className="px-1 py-6 text-sm text-muted-foreground">
              Popular right now: bouquets, owl keychains, desk pots, DIY kits.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
