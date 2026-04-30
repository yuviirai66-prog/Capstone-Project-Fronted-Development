import { Link, NavLink, useNavigate } from "react-router-dom";
import { Heart, Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { useState } from "react";
import { categories } from "@/data/products";
const Navbar = () => {
  const { cartCount, wishlist } = useShop();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const onSearch = (e) => {
    e.preventDefault();
    if (q.trim()) nav(`/search?q=${encodeURIComponent(q.trim())}`);
  };
  return <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
      <div className="container flex items-center gap-6 h-16">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="h-9 w-9 rounded-xl bg-gradient-primary shadow-glow flex items-center justify-center">
            <ShoppingBag className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-display font-extrabold text-gradient">Lumora</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {categories.map((c) => <NavLink
    key={c.slug}
    to={`/category/${c.slug}`}
    className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium transition-smooth hover:bg-secondary ${isActive ? "text-primary" : "text-foreground/80"}`}
  >
              {c.name}
            </NavLink>)}
        </nav>

        <form onSubmit={onSearch} className="hidden lg:flex flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
    value={q}
    onChange={(e) => setQ(e.target.value)}
    placeholder="Search products..."
    className="w-full pl-10 pr-4 py-2 rounded-full bg-secondary border border-transparent focus:border-primary focus:outline-none text-sm transition-smooth"
  />
        </form>

        <div className="flex items-center gap-1 ml-auto">
          <Link to="/wishlist" className="relative p-2 rounded-md hover:bg-secondary transition-smooth">
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                {wishlist.length}
              </span>}
          </Link>
          <Link to="/cart" className="relative p-2 rounded-md hover:bg-secondary transition-smooth">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                {cartCount}
              </span>}
          </Link>
          <Link to="/profile" className="p-2 rounded-md hover:bg-secondary transition-smooth hidden sm:block">
            <User className="h-5 w-5" />
          </Link>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-md hover:bg-secondary">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && <div className="md:hidden border-t border-border bg-background animate-fade-in">
          <div className="container py-3 flex flex-col gap-1">
            <form onSubmit={onSearch} className="relative mb-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
    value={q}
    onChange={(e) => setQ(e.target.value)}
    placeholder="Search..."
    className="w-full pl-10 pr-4 py-2 rounded-full bg-secondary text-sm"
  />
            </form>
            {categories.map((c) => <Link
    key={c.slug}
    to={`/category/${c.slug}`}
    onClick={() => setOpen(false)}
    className="px-3 py-2 rounded-md hover:bg-secondary text-sm font-medium"
  >
                {c.name}
              </Link>)}
            <Link to="/profile" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md hover:bg-secondary text-sm font-medium">
              My Profile
            </Link>
          </div>
        </div>}
    </header>;
};
export {
  Navbar
};
