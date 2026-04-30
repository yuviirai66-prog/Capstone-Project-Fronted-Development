import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { useShop } from "@/context/ShopContext";
import { products } from "@/data/products";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
const Wishlist = () => {
  const { wishlist } = useShop();
  const items = products.filter((p) => wishlist.includes(p.id));
  return <Layout>
      <section className="container py-10">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-8">My Wishlist</h1>
        {items.length === 0 ? <div className="text-center py-16">
            <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-6">Your wishlist is empty.</p>
            <Link to="/" className="px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold shadow-elegant inline-block">
              Browse products
            </Link>
          </div> : <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>}
      </section>
    </Layout>;
};
var stdin_default = Wishlist;
export {
  stdin_default as default
};
