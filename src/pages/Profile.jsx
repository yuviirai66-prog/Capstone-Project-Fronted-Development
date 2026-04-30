import { Layout } from "@/components/Layout";
import { useShop } from "@/context/ShopContext";
import { User, Mail, MapPin, Package, Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
const Profile = () => {
  const { wishlist, cartCount } = useShop();
  return <Layout>
      <section className="container py-10">
        <div className="bg-gradient-primary rounded-3xl p-8 md:p-10 text-primary-foreground shadow-elegant mb-8 flex items-center gap-5">
          <div className="h-20 w-20 rounded-full bg-background/20 backdrop-blur flex items-center justify-center">
            <User className="h-10 w-10" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold">Hello, Student</h1>
            <p className="opacity-90 text-sm">Welcome back to Lumora 👋</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Link to="/cart" className="bg-card rounded-2xl p-6 shadow-card hover:shadow-elegant transition-smooth">
            <ShoppingBag className="h-7 w-7 text-primary mb-3" />
            <p className="text-2xl font-extrabold">{cartCount}</p>
            <p className="text-sm text-muted-foreground">Items in cart</p>
          </Link>
          <Link to="/wishlist" className="bg-card rounded-2xl p-6 shadow-card hover:shadow-elegant transition-smooth">
            <Heart className="h-7 w-7 text-accent mb-3" />
            <p className="text-2xl font-extrabold">{wishlist.length}</p>
            <p className="text-sm text-muted-foreground">Wishlist items</p>
          </Link>
          <div className="bg-card rounded-2xl p-6 shadow-card">
            <Package className="h-7 w-7 text-success mb-3" />
            <p className="text-2xl font-extrabold">0</p>
            <p className="text-sm text-muted-foreground">Past orders</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-card rounded-2xl p-6 shadow-card">
            <h3 className="font-bold mb-4">Account details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3"><User className="h-4 w-4 text-muted-foreground" /> Student User</div>
              <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-muted-foreground" /> student@example.com</div>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-muted-foreground" /> 123 Demo Street, City</div>
            </div>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-card">
            <h3 className="font-bold mb-4">Preferences</h3>
            <p className="text-sm text-muted-foreground">Email notifications enabled. Recommendations personalized.</p>
          </div>
        </div>
      </section>
    </Layout>;
};
var stdin_default = Profile;
export {
  stdin_default as default
};
