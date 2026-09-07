import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Logo } from "./Logo";
import { SearchDialog } from "./SearchDialog";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useShop } from "@/lib/shop-store";

const nav = [
  { label: "Deals of the Day", to: "/deals" },
  { label: "Categories", to: "/categories" },
  { label: "Tutorials", to: "/tutorials" },
  { label: "DIY Kits & Accessories", to: "/diy-kits" },
  { label: "Stories", to: "/stories" },
] as const;

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, wishlist } = useShop();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 lg:flex-1">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              className="-ml-2 rounded-full p-2 transition-colors hover:bg-muted lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-background p-6">
              <div className="mb-8">
                <Logo />
              </div>
              <nav className="flex flex-col gap-1">
                {nav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-muted"
                    activeProps={{ className: "bg-blush/50 text-blush-foreground" }}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/shop"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-muted"
                >
                  All Products
                </Link>
                <Link
                  to="/about"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-muted"
                >
                  Our Story
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-muted"
                >
                  Contact Us
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-muted"
                >
                  My Profile
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
          <Logo />
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
              activeProps={{ className: "bg-blush/60 text-blush-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-1">
          <Link
            to="/contact"
            className="mr-1 hidden rounded-full px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-muted xl:block"
          >
            Contact Us
          </Link>
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="rounded-full p-2.5 transition-colors hover:bg-muted"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative rounded-full p-2.5 transition-colors hover:bg-muted"
          >
            <Heart className="h-[18px] w-[18px]" />
            {wishlist.length > 0 && <Badge count={wishlist.length} />}
          </Link>
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative rounded-full p-2.5 transition-colors hover:bg-muted"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {cartCount > 0 && <Badge count={cartCount} />}
          </Link>
          <Link
            to="/profile"
            aria-label="Profile"
            className="rounded-full p-2.5 transition-colors hover:bg-muted"
          >
            <User className="h-[18px] w-[18px]" />
          </Link>
        </div>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}

function Badge({ count }: { count: number }) {
  return (
    <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
      {count}
    </span>
  );
}
