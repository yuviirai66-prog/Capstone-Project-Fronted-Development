import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
const Search = () => {
  const [params] = useSearchParams();
  const q = (params.get("q") || "").toLowerCase();
  const results = products.filter(
    (p) => p.name.toLowerCase().includes(q) || p.category.includes(q) || p.description.toLowerCase().includes(q)
  );
  return <Layout>
      <section className="container py-10">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-2">Search results</h1>
        <p className="text-muted-foreground mb-8">{results.length} results for "{q}"</p>
        {results.length === 0 ? <div className="text-center py-16 text-muted-foreground">No products found. Try a different search.</div> : <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {results.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>}
      </section>
    </Layout>;
};
var stdin_default = Search;
export {
  stdin_default as default
};
