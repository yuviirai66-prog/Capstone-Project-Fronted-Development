import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { toast } from "sonner";
const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, inWishlist } = useShop();
  const liked = inWishlist(product.id);
  return <div className="group relative bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-smooth animate-fade-in">
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-secondary">
        <img
    src={product.image}
    alt={product.name}
    loading="lazy"
    className="h-full w-full object-cover group-hover:scale-110 transition-smooth duration-500"
  />
        {product.badge && <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold bg-gradient-primary text-primary-foreground shadow-glow">
            {product.badge}
          </span>}
      </Link>
      <button
    onClick={(e) => {
      e.preventDefault();
      toggleWishlist(product.id);
      toast(liked ? "Removed from wishlist" : "Added to wishlist \u2764");
    }}
    className="absolute top-3 right-3 h-9 w-9 rounded-full bg-background/90 backdrop-blur flex items-center justify-center hover:scale-110 transition-smooth"
    aria-label="Toggle wishlist"
  >
        <Heart className={`h-4 w-4 ${liked ? "fill-accent text-accent" : "text-foreground"}`} />
      </button>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-1">
          <Star className="h-3.5 w-3.5 fill-primary text-primary" />
          <span className="text-xs text-muted-foreground">{product.rating}</span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-sm line-clamp-1 hover:text-primary transition-smooth">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-lg">${product.price.toFixed(2)}</span>
            {product.oldPrice && <span className="text-xs text-muted-foreground line-through">${product.oldPrice.toFixed(2)}</span>}
          </div>
          <button
    onClick={(e) => {
      e.preventDefault();
      addToCart(product.id);
      toast.success("Added to cart");
    }}
    className="h-9 w-9 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center hover:scale-110 transition-smooth shadow-glow"
    aria-label="Add to cart"
  >
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>;
};
export {
  ProductCard
};
