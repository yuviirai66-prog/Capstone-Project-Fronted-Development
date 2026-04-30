import { Link } from "react-router-dom";
import { ShoppingBag, Instagram, Twitter, Facebook } from "lucide-react";
const Footer = () => <footer className="bg-secondary/50 border-t border-border mt-20">
    <div className="container py-12 grid gap-8 md:grid-cols-4">
      <div>
        <Link to="/" className="flex items-center gap-2 mb-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-primary flex items-center justify-center">
            <ShoppingBag className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-display font-extrabold text-gradient">Lumora</span>
        </Link>
        <p className="text-sm text-muted-foreground">Modern shopping, curated for you.</p>
      </div>
      <div>
        <h4 className="font-semibold mb-3">Shop</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><Link to="/category/clothes" className="hover:text-primary">Clothes</Link></li>
          <li><Link to="/category/kids" className="hover:text-primary">Kids</Link></li>
          <li><Link to="/category/jewellery" className="hover:text-primary">Jewellery</Link></li>
          <li><Link to="/category/gadgets" className="hover:text-primary">Gadgets</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-3">Account</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><Link to="/profile" className="hover:text-primary">Profile</Link></li>
          <li><Link to="/wishlist" className="hover:text-primary">Wishlist</Link></li>
          <li><Link to="/cart" className="hover:text-primary">Cart</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-3">Follow us</h4>
        <div className="flex gap-3">
          <a href="#" className="p-2 rounded-full bg-background hover:bg-primary hover:text-primary-foreground transition-smooth"><Instagram className="h-4 w-4" /></a>
          <a href="#" className="p-2 rounded-full bg-background hover:bg-primary hover:text-primary-foreground transition-smooth"><Twitter className="h-4 w-4" /></a>
          <a href="#" className="p-2 rounded-full bg-background hover:bg-primary hover:text-primary-foreground transition-smooth"><Facebook className="h-4 w-4" /></a>
        </div>
      </div>
    </div>
    <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
      © {(/* @__PURE__ */ new Date()).getFullYear()} Lumora. Built as a class project.
    </div>
  </footer>;
export {
  Footer
};
