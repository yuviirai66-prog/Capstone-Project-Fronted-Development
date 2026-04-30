import { useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/data/products";
import { SlidersHorizontal } from "lucide-react";
const Category = () => {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const cat = categories.find((c) => c.slug === slug);
  const sub = params.get("sub");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(500);
  const filtered = useMemo(() => {
    let list = products.filter((p) => p.category === slug);
    if (sub) list = list.filter((p) => p.subcategory === sub);
    list = list.filter((p) => p.price <= maxPrice);
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [slug, sub, sort, maxPrice]);
  if (!cat) return <Layout><div className="container py-20 text-center">Category not found</div></Layout>;
  const showSub = slug === "clothes";
  return <Layout>
      <section className="bg-gradient-soft py-12">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-extrabold">{cat.name}</h1>
          <p className="text-muted-foreground mt-2">{cat.description}</p>

          {showSub && <div className="flex gap-2 mt-6">
              <button
    onClick={() => {
      params.delete("sub");
      setParams(params);
    }}
    className={`px-4 py-2 rounded-full text-sm font-semibold transition-smooth ${!sub ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-card hover:bg-secondary"}`}
  >
                All
              </button>
              <button
    onClick={() => {
      params.set("sub", "men");
      setParams(params);
    }}
    className={`px-4 py-2 rounded-full text-sm font-semibold transition-smooth ${sub === "men" ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-card hover:bg-secondary"}`}
  >
                Men
              </button>
              <button
    onClick={() => {
      params.set("sub", "women");
      setParams(params);
    }}
    className={`px-4 py-2 rounded-full text-sm font-semibold transition-smooth ${sub === "women" ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-card hover:bg-secondary"}`}
  >
                Women
              </button>
            </div>}
        </div>
      </section>

      <section className="container py-10 grid lg:grid-cols-[260px_1fr] gap-8">
        {
    /* Filters */
  }
        <aside className="bg-card rounded-2xl p-6 shadow-card h-fit lg:sticky lg:top-20">
          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal className="h-4 w-4" />
            <h3 className="font-bold">Filters</h3>
          </div>
          <div className="mb-6">
            <label className="text-sm font-semibold block mb-2">Max price: ${maxPrice}</label>
            <input type="range" min={20} max={500} step={10} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="w-full accent-primary" />
          </div>
          <div>
            <label className="text-sm font-semibold block mb-2">Sort by</label>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="w-full p-2 rounded-md bg-secondary border border-border text-sm">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </aside>

        <div>
          <p className="text-sm text-muted-foreground mb-4">{filtered.length} products</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          {filtered.length === 0 && <div className="text-center py-20 text-muted-foreground">No products match your filters.</div>}
        </div>
      </section>
    </Layout>;
};
var stdin_default = Category;
export {
  stdin_default as default
};
