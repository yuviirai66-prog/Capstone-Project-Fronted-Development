import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/data/products";
const ShopContext = createContext(null);
const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart") || "[]");
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist") || "[]");
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);
  const addToCart = (id, qty = 1) => setCart((c) => {
    const found = c.find((i) => i.id === id);
    if (found) return c.map((i) => i.id === id ? { ...i, qty: i.qty + qty } : i);
    return [...c, { id, qty }];
  });
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const updateQty = (id, qty) => setCart((c) => c.map((i) => i.id === id ? { ...i, qty: Math.max(1, qty) } : i));
  const clearCart = () => setCart([]);
  const toggleWishlist = (id) => setWishlist((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]);
  const inWishlist = (id) => wishlist.includes(id);
  const cartProducts = useMemo(
    () => cart.map((i) => ({ product: getProduct(i.id), qty: i.qty })).filter((x) => x.product),
    [cart]
  );
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cartProducts.reduce((s, x) => s + x.product.price * x.qty, 0);
  return <ShopContext.Provider
    value={{ cart, wishlist, addToCart, removeFromCart, updateQty, clearCart, toggleWishlist, inWishlist, cartCount, cartTotal, cartProducts }}
  >
      {children}
    </ShopContext.Provider>;
};
const useShop = () => {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be inside ShopProvider");
  return ctx;
};
export {
  ShopProvider,
  useShop
};
