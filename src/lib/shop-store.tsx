import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products, type Product } from "@/data/catalog";

export interface CartLine {
  productId: string;
  qty: number;
  variant?: string;
}

interface ShopState {
  cart: CartLine[];
  wishlist: string[];
  hydrated: boolean;
  addToCart: (productId: string, qty?: number, variant?: string) => void;
  removeFromCart: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartCount: number;
  subtotal: number;
  delivery: number;
  total: number;
  cartProducts: { product: Product; line: CartLine }[];
  wishlistProducts: Product[];
}

const ShopContext = createContext<ShopState | null>(null);

const CART_KEY = "loopowl.cart";
const WISH_KEY = "loopowl.wishlist";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(read<CartLine[]>(CART_KEY, []));
    setWishlist(read<string[]>(WISH_KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (hydrated) localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const addToCart = useCallback((productId: string, qty = 1, variant?: string) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.productId === productId);
      if (existing) {
        return prev.map((l) =>
          l.productId === productId ? { ...l, qty: l.qty + qty, variant: variant ?? l.variant } : l,
        );
      }
      return [...prev, { productId, qty, variant }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((l) => l.productId !== productId));
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => l.productId !== productId)
        : prev.map((l) => (l.productId === productId ? { ...l, qty } : l)),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  }, []);

  const value = useMemo<ShopState>(() => {
    const cartProducts = cart
      .map((line) => {
        const product = products.find((p) => p.id === line.productId);
        return product ? { product, line } : null;
      })
      .filter(Boolean) as { product: Product; line: CartLine }[];

    const subtotal = cartProducts.reduce((sum, { product, line }) => sum + product.price * line.qty, 0);
    const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 79;

    return {
      cart,
      wishlist,
      hydrated,
      addToCart,
      removeFromCart,
      setQty,
      clearCart,
      toggleWishlist,
      isWishlisted: (id: string) => wishlist.includes(id),
      cartCount: cart.reduce((n, l) => n + l.qty, 0),
      subtotal,
      delivery,
      total: subtotal + delivery,
      cartProducts,
      wishlistProducts: wishlist
        .map((id) => products.find((p) => p.id === id))
        .filter(Boolean) as Product[],
    };
  }, [cart, wishlist, hydrated, addToCart, removeFromCart, setQty, clearCart, toggleWishlist]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}

export const formatPrice = (value: number) =>
  `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
