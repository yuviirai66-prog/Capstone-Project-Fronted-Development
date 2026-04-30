import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { useShop } from "@/context/ShopContext";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
const Checkout = () => {
  const { cartProducts, cartTotal, clearCart } = useShop();
  const nav = useNavigate();
  const [done, setDone] = useState(false);
  const shipping = cartTotal > 50 || cartTotal === 0 ? 0 : 9.99;
  const total = cartTotal + shipping + cartTotal * 0.08;
  const submit = (e) => {
    e.preventDefault();
    setDone(true);
    clearCart();
    toast.success("Order placed!");
  };
  if (done)
    return <Layout>
        <section className="container py-20 text-center max-w-md mx-auto">
          <CheckCircle2 className="h-20 w-20 mx-auto text-success mb-4" />
          <h1 className="text-3xl font-extrabold mb-2">Thank you!</h1>
          <p className="text-muted-foreground mb-8">Your order has been placed successfully. A confirmation email is on the way.</p>
          <button onClick={() => nav("/")} className="px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:scale-105 transition-smooth">
            Continue Shopping
          </button>
        </section>
      </Layout>;
  if (cartProducts.length === 0) {
    nav("/cart");
    return null;
  }
  return <Layout>
      <section className="container py-10">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-8">Checkout</h1>
        <form onSubmit={submit} className="grid lg:grid-cols-[1fr_380px] gap-8">
          <div className="space-y-6">
            <div className="bg-card rounded-2xl p-6 shadow-card">
              <h3 className="font-bold mb-4">Contact</h3>
              <input required type="email" placeholder="Email" className="w-full p-3 rounded-md bg-secondary border border-border" />
            </div>
            <div className="bg-card rounded-2xl p-6 shadow-card">
              <h3 className="font-bold mb-4">Shipping address</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <input required placeholder="First name" className="p-3 rounded-md bg-secondary border border-border" />
                <input required placeholder="Last name" className="p-3 rounded-md bg-secondary border border-border" />
                <input required placeholder="Address" className="p-3 rounded-md bg-secondary border border-border sm:col-span-2" />
                <input required placeholder="City" className="p-3 rounded-md bg-secondary border border-border" />
                <input required placeholder="ZIP code" className="p-3 rounded-md bg-secondary border border-border" />
              </div>
            </div>
            <div className="bg-card rounded-2xl p-6 shadow-card">
              <h3 className="font-bold mb-4">Payment (demo)</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <input required placeholder="Card number" className="p-3 rounded-md bg-secondary border border-border sm:col-span-2" />
                <input required placeholder="MM / YY" className="p-3 rounded-md bg-secondary border border-border" />
                <input required placeholder="CVC" className="p-3 rounded-md bg-secondary border border-border" />
              </div>
            </div>
          </div>

          <aside className="bg-card rounded-2xl p-6 shadow-card h-fit lg:sticky lg:top-20">
            <h3 className="font-bold text-lg mb-4">Your order</h3>
            <div className="space-y-3 mb-4">
              {cartProducts.map(({ product, qty }) => <div key={product.id} className="flex gap-3">
                  <img src={product.image} alt={product.name} className="h-14 w-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold line-clamp-1">{product.name}</p>
                    <p className="text-xs text-muted-foreground">Qty {qty}</p>
                  </div>
                  <p className="text-sm font-bold">${(product.price * qty).toFixed(2)}</p>
                </div>)}
            </div>
            <div className="border-t border-border pt-3 flex justify-between font-bold">
              <span>Total</span><span className="text-gradient">${total.toFixed(2)}</span>
            </div>
            <button type="submit" className="mt-6 block w-full text-center px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:scale-[1.02] transition-smooth">
              Place Order
            </button>
          </aside>
        </form>
      </section>
    </Layout>;
};
var stdin_default = Checkout;
export {
  stdin_default as default
};
