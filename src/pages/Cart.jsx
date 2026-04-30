import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { useShop } from "@/context/ShopContext";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
const Cart = () => {
  const { cartProducts, updateQty, removeFromCart, cartTotal, clearCart } = useShop();
  const shipping = cartTotal > 50 || cartTotal === 0 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;
  if (cartProducts.length === 0)
    return <Layout>
        <section className="container py-20 text-center">
          <div className="inline-flex h-20 w-20 rounded-full bg-secondary items-center justify-center mb-6">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="text-3xl font-extrabold mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
          <Link to="/" className="px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:scale-105 transition-smooth inline-block">
            Start Shopping
          </Link>
        </section>
      </Layout>;
  return <Layout>
      <section className="container py-10">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-8">Shopping Cart</h1>
        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          <div className="space-y-3">
            {cartProducts.map(({ product, qty }) => <div key={product.id} className="bg-card rounded-2xl p-4 shadow-card flex gap-4 animate-fade-in">
                <Link to={`/product/${product.id}`} className="shrink-0">
                  <img src={product.image} alt={product.name} className="h-24 w-24 rounded-xl object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold hover:text-primary transition-smooth line-clamp-1">{product.name}</h3>
                  </Link>
                  <p className="text-sm text-muted-foreground capitalize">{product.category}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center bg-secondary rounded-full">
                      <button onClick={() => updateQty(product.id, qty - 1)} className="p-2"><Minus className="h-3.5 w-3.5" /></button>
                      <span className="px-2 text-sm font-semibold w-8 text-center">{qty}</span>
                      <button onClick={() => updateQty(product.id, qty + 1)} className="p-2"><Plus className="h-3.5 w-3.5" /></button>
                    </div>
                    <p className="font-bold">${(product.price * qty).toFixed(2)}</p>
                  </div>
                </div>
                <button onClick={() => removeFromCart(product.id)} className="text-muted-foreground hover:text-destructive transition-smooth self-start">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>)}
            <button onClick={clearCart} className="text-sm text-muted-foreground hover:text-destructive">Clear cart</button>
          </div>

          <aside className="bg-card rounded-2xl p-6 shadow-card h-fit lg:sticky lg:top-20">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Tax (est.)</span><span>${tax.toFixed(2)}</span></div>
              <div className="border-t border-border pt-3 mt-3 flex justify-between font-bold text-lg">
                <span>Total</span><span className="text-gradient">${total.toFixed(2)}</span>
              </div>
            </div>
            <Link to="/checkout" className="mt-6 block w-full text-center px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:scale-[1.02] transition-smooth">
              Checkout
            </Link>
          </aside>
        </div>
      </section>
    </Layout>;
};
var stdin_default = Cart;
export {
  stdin_default as default
};
