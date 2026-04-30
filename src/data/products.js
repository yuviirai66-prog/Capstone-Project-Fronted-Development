const img = (q, seed) => `https://images.unsplash.com/photo-${q}?auto=format&fit=crop&w=800&q=80&sig=${seed}`;
const products = [
  // ===== CLOTHES — MEN =====
  { id: "m1", name: "Classic Oxford Shirt", price: 49.99, oldPrice: 69.99, rating: 4.6, category: "clothes", subcategory: "men", image: img("1602810318383-e386cc2a3ccf", 1), description: "Crisp cotton oxford for any occasion.", badge: "Sale" },
  { id: "m2", name: "Slim Fit Denim Jeans", price: 59, rating: 4.4, category: "clothes", subcategory: "men", image: img("1542272604-787c3835535d", 2), description: "Premium stretch denim with modern slim cut." },
  { id: "m3", name: "Wool Blend Overcoat", price: 189, rating: 4.8, category: "clothes", subcategory: "men", image: img("1591047139829-d91aecb6caea", 3), description: "Tailored overcoat for cold-weather elegance.", badge: "New" },
  { id: "m4", name: "Graphic Cotton Tee", price: 24.5, rating: 4.3, category: "clothes", subcategory: "men", image: img("1521572163474-6864f9cf17ab", 4), description: "Soft cotton tee with minimal print." },
  { id: "m5", name: "Leather Bomber Jacket", price: 229, oldPrice: 279, rating: 4.7, category: "clothes", subcategory: "men", image: img("1551028719-00167b16eac5", 5), description: "Genuine leather, timeless silhouette." },
  { id: "m6", name: "Chino Trousers", price: 54, rating: 4.2, category: "clothes", subcategory: "men", image: img("1473966968600-fa801b869a1a", 6), description: "Versatile chinos for work and weekend." },
  // ===== CLOTHES — WOMEN =====
  { id: "w1", name: "Floral Summer Dress", price: 79, oldPrice: 99, rating: 4.7, category: "clothes", subcategory: "women", image: img("1572804013309-59a88b7e92f1", 7), description: "Light, breezy floral dress for sunny days.", badge: "Sale" },
  { id: "w2", name: "Cashmere Sweater", price: 139, rating: 4.8, category: "clothes", subcategory: "women", image: img("1525507119028-ed4c629a60a3", 8), description: "Ultra soft cashmere knit." },
  { id: "w3", name: "High-Waist Jeans", price: 65, rating: 4.5, category: "clothes", subcategory: "women", image: img("1541099649105-f69ad21f3246", 9), description: "Flattering high-waist denim." },
  { id: "w4", name: "Silk Blouse", price: 89, rating: 4.4, category: "clothes", subcategory: "women", image: img("1564257631407-4deb1f99d992", 10), description: "Elegant pure silk blouse.", badge: "New" },
  { id: "w5", name: "Trench Coat", price: 199, rating: 4.6, category: "clothes", subcategory: "women", image: img("1539109136881-3be0616acf4b", 11), description: "Classic beige trench, tailored fit." },
  { id: "w6", name: "Pleated Midi Skirt", price: 69, rating: 4.3, category: "clothes", subcategory: "women", image: img("1583496661160-fb5886a13d44", 12), description: "Flowy pleated midi for any season." },
  // ===== KIDS =====
  { id: "k1", name: "Rainbow Hoodie", price: 34, rating: 4.7, category: "kids", image: img("1503944583220-79d8926ad5e2", 13), description: "Soft fleece hoodie kids love.", badge: "New" },
  { id: "k2", name: "Dino Print Tee", price: 18.5, rating: 4.5, category: "kids", image: img("1519278409-1f56fdda7fe5", 14), description: "Fun dinosaur graphic tee." },
  { id: "k3", name: "Denim Overalls", price: 42, oldPrice: 55, rating: 4.6, category: "kids", image: img("1622290291468-a28f7a7dc4a1", 15), description: "Classic blue denim overalls.", badge: "Sale" },
  { id: "k4", name: "Sneaker Lights", price: 49, rating: 4.8, category: "kids", image: img("1514989940723-e8e51635b782", 16), description: "Light-up sneakers for active kids." },
  { id: "k5", name: "Winter Beanie Set", price: 22, rating: 4.4, category: "kids", image: img("1545452892-9a0afe3dc56e", 17), description: "Warm beanie + glove set." },
  { id: "k6", name: "Plush Backpack", price: 29, rating: 4.5, category: "kids", image: img("1622290291165-d341f1937c43", 18), description: "Adorable plush backpack." },
  // ===== JEWELLERY =====
  { id: "j1", name: "Gold Hoop Earrings", price: 129, rating: 4.8, category: "jewellery", image: img("1535632787350-4e68ef0ac584", 19), description: "18k gold-plated hoops.", badge: "New" },
  { id: "j2", name: "Diamond Pendant", price: 459, oldPrice: 549, rating: 4.9, category: "jewellery", image: img("1599643478518-a784e5dc4c8f", 20), description: "Solitaire diamond on white gold.", badge: "Sale" },
  { id: "j3", name: "Pearl Bracelet", price: 89, rating: 4.6, category: "jewellery", image: img("1611591437281-460bfbe1220a", 21), description: "Freshwater pearl bracelet." },
  { id: "j4", name: "Silver Chain Necklace", price: 75, rating: 4.5, category: "jewellery", image: img("1515562141207-7a88fb7ce338", 22), description: "Sterling silver minimalist chain." },
  { id: "j5", name: "Rose Gold Ring", price: 199, rating: 4.7, category: "jewellery", image: img("1605100804763-247f67b3557e", 23), description: "Stackable rose gold ring." },
  { id: "j6", name: "Sapphire Studs", price: 299, rating: 4.8, category: "jewellery", image: img("1602173574767-37ac01994b2a", 24), description: "Royal blue sapphire studs." },
  // ===== GADGETS =====
  { id: "g1", name: "Wireless Headphones", price: 249, oldPrice: 299, rating: 4.7, category: "gadgets", image: img("1505740420928-5e560c06d30e", 25), description: "Active noise cancellation, 40h battery.", badge: "Sale" },
  { id: "g2", name: "Smart Watch Pro", price: 379, rating: 4.8, category: "gadgets", image: img("1546868871-7041f2a55e12", 26), description: "Health tracking, GPS, AMOLED display." },
  { id: "g3", name: "4K Action Camera", price: 299, rating: 4.6, category: "gadgets", image: img("1502920917128-1aa500764cbd", 27), description: "Compact 4K60 action cam.", badge: "New" },
  { id: "g4", name: "Portable Speaker", price: 129, rating: 4.5, category: "gadgets", image: img("1608043152269-423dbba4e7e1", 28), description: "Waterproof Bluetooth speaker." },
  { id: "g5", name: "Mechanical Keyboard", price: 159, rating: 4.7, category: "gadgets", image: img("1587829741301-dc798b83add3", 29), description: "Hot-swap RGB mechanical keyboard." },
  { id: "g6", name: "Drone Mini", price: 449, rating: 4.6, category: "gadgets", image: img("1473968512647-3e447244af8f", 30), description: "Foldable 4K drone with 30min flight." }
];
const categories = [
  { slug: "clothes", name: "Clothes", description: "Men & women fashion essentials" },
  { slug: "kids", name: "Kids", description: "Fun and comfy for the little ones" },
  { slug: "jewellery", name: "Jewellery", description: "Sparkle for every occasion" },
  { slug: "gadgets", name: "Gadgets", description: "Latest tech you'll love" }
];
const getProduct = (id) => products.find((p) => p.id === id);
export {
  categories,
  getProduct,
  products
};
