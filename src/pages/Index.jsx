import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/data/products";
import { ArrowRight, Sparkles, Truck, ShieldCheck, RefreshCcw } from "lucide-react";
import hero from "@/assets/hero.jpg";
const Index = () => {
  const featured = products.filter((p) => p.badge).slice(0, 8);
  return <Layout>
      {
    /* Hero */
  }
      <section className="relative overflow-hidden bg-gradient-soft">
        <div className="container grid md:grid-cols-2 gap-10 items-center py-16 md:py-24">
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-5">
              <Sparkles className="h-3.5 w-3.5" /> New Spring Collection
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
              Shop the <span className="text-gradient">extraordinary</span>, every day.
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              Curated clothes, kids essentials, fine jewellery and the latest gadgets — all in one beautiful place.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/category/clothes" className="px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:scale-105 transition-smooth inline-flex items-center gap-2">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/category/gadgets" className="px-6 py-3 rounded-full border-2 border-foreground/10 font-semibold hover:border-primary hover:text-primary transition-smooth">
                Explore Gadgets
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
    src={hero}
    alt="Lumora featured products"
    width={1600}
    height={900}
    className="rounded-3xl shadow-elegant w-full object-cover aspect-[4/3] animate-scale-in"
  />
            <div className="absolute -bottom-5 -left-5 bg-card rounded-2xl shadow-card p-4 animate-float hidden sm:block">
              <p className="text-xs text-muted-foreground">Free shipping over</p>
              <p className="font-bold text-lg text-gradient">$50</p>
            </div>
          </div>
        </div>
      </section>

      {
    /* Trust */
  }
      <section className="container py-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
    { icon: Truck, t: "Free Shipping", s: "On orders over $50" },
    { icon: ShieldCheck, t: "Secure Payment", s: "100% protected" },
    { icon: RefreshCcw, t: "Easy Returns", s: "30-day policy" },
    { icon: Sparkles, t: "New Arrivals", s: "Every week" }
  ].map(({ icon: Icon, t, s }) => <div key={t} className="bg-card rounded-2xl p-5 shadow-card flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
              <Icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-semibold text-sm">{t}</p>
              <p className="text-xs text-muted-foreground">{s}</p>
            </div>
          </div>)}
      </section>

      {
    /* Categories */
  }
      <section className="container py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">Shop by category</h2>
            <p className="text-muted-foreground mt-2">Find exactly what you're looking for</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((c) => {
    const sample = products.find((p) => p.category === c.slug);
    return <Link
      key={c.slug}
      to={`/category/${c.slug}`}
      className="group relative aspect-[4/5] rounded-3xl overflow-hidden shadow-card hover:shadow-elegant transition-smooth"
    >
                <img src={sample.image} alt={c.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-smooth duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-background">
                  <h3 className="font-display font-bold text-2xl">{c.name}</h3>
                  <p className="text-sm opacity-90">{c.description}</p>
                </div>
              </Link>;
  })}
        </div>
      </section>

      {
    /* Featured */
  }
      <section className="container py-12">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold">Featured products</h2>
          <Link to="/category/clothes" className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1">
            See all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {
    /* Newsletter */
  }
      <section className="container py-16">
        <div className="rounded-3xl bg-gradient-primary p-10 md:p-14 text-center text-primary-foreground shadow-elegant">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Get 10% off your first order</h2>
          <p className="opacity-90 mb-6">Subscribe to our newsletter for fresh drops & exclusive deals.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex max-w-md mx-auto gap-2">
            <input type="email" required placeholder="your@email.com" className="flex-1 px-4 py-3 rounded-full text-foreground" />
            <button className="px-6 py-3 rounded-full bg-foreground text-background font-semibold hover:scale-105 transition-smooth">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </Layout>;
};
var stdin_default = Index;
export {
  stdin_default as default
};
