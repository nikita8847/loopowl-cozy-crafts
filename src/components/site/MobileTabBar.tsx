import { Link } from "@tanstack/react-router";
import { Heart, Home, LayoutGrid, ShoppingBag } from "lucide-react";
import { useShop } from "@/lib/shop-store";

export function MobileTabBar() {
  const { cartCount, wishlist } = useShop();

  const items = [
    { to: "/", label: "Home", icon: Home, badge: 0 },
    { to: "/shop", label: "Shop", icon: LayoutGrid, badge: 0 },
    { to: "/wishlist", label: "Wishlist", icon: Heart, badge: wishlist.length },
    { to: "/cart", label: "Cart", icon: ShoppingBag, badge: cartCount },
  ] as const;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur-md md:hidden">
      <ul className="mx-auto flex max-w-md">
        {items.map(({ to, label, icon: Icon, badge }) => (
          <li key={to} className="flex-1">
            <Link
              to={to}
              className="flex flex-col items-center gap-1 py-2.5 text-[11px] text-muted-foreground"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: to === "/" }}
            >
              <span className="relative">
                <Icon className="h-5 w-5" />
                {badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                    {badge}
                  </span>
                )}
              </span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
