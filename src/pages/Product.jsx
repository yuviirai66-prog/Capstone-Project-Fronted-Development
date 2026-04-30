import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { getProduct, products } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { Heart, ShoppingBag, Star, Truck, ShieldCheck, RefreshCcw, ChevronRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
const Product = () => {
  const { id } = useParams();
  const product = getProduct(id || "");
  const { addToCart, toggleWishlist, inWishlist } = useShop();
  const [qty, setQty] = useState(1);
  if (!product) return <Layout><div className="container py-20 text-center">Product not found</div></Layout>;
  const liked = inWishlist(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  return <Layout>
      <div className="container py-6 text-sm text-muted-foreground flex items-center gap-1">
        <Link to="/" className="hover:text-primary">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/category/${product.category}`} className="hover:text-primary capitalize">{product.category}</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-foreground">{product.name}</span>
      </div>

      <section className="container grid md:grid-cols-2 gap-10 pb-12">
        <div className="rounded-3xl overflow-hidden bg-secondary shadow-card aspect-square">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="animate-fade-in">
          {product.badge && <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-primary text-primary-foreground mb-3">{product.badge}</span>}
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`h-4 w-4 ${n <= Math.round(product.rating) ? "fill-primary text-primary" : "text-muted"}`} />)}
            </div>
            <span className="text-sm text-muted-foreground">{product.rating} rating</span>
          </div>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-extrabold text-gradient">${product.price.toFixed(2)}</span>
            {product.oldPrice && <span className="text-lg text-muted-foreground line-through">${product.oldPrice.toFixed(2)}</span>}
          </div>
          <p className="text-muted-foreground mb-8">{product.description}</p>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center bg-secondary rounded-full">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2 font-bold">−</button>
              <span className="px-3 font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2 font-bold">+</button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-8">
            <button
    onClick={() => {
      addToCart(product.id, qty);
      toast.success(`Added ${qty} to cart`);
    }}
    className="flex-1 min-w-[200px] px-6 py-4 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:scale-[1.02] transition-smooth inline-flex items-center justify-center gap-2"
  >
              <ShoppingBag className="h-5 w-5" /> Add to Cart
            </button>
            <button
    onClick={() => {
      toggleWishlist(product.id);
      toast(liked ? "Removed from wishlist" : "Added to wishlist \u2764");
    }}
    className="px-6 py-4 rounded-full border-2 border-foreground/10 hover:border-primary hover:text-primary transition-smooth"
  >
              <Heart className={`h-5 w-5 ${liked ? "fill-accent text-accent" : ""}`} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
    { icon: Truck, t: "Free Shipping" },
    { icon: ShieldCheck, t: "Secure Pay" },
    { icon: RefreshCcw, t: "30d Returns" }
  ].map(({ icon: Icon, t }) => <div key={t} className="bg-secondary rounded-xl p-3 text-center">
                <Icon className="h-5 w-5 mx-auto mb-1 text-primary" />
                <p className="text-xs font-medium">{t}</p>
              </div>)}
          </div>
        </div>
      </section>

      {related.length > 0 && <section className="container py-12">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-6">You may also like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>}
    </Layout>;
};
var stdin_default = Product;
export {
  stdin_default as default
};
