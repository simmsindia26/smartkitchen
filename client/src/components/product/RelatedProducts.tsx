import { useEffect, useState } from "react";
import ProductGrid from "./ProductGrid";
import ProductService from "../../services/product.services";

interface Props {
  category: string;
}

const RelatedProducts = ({ category }: Props) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (category) {
      fetchProducts();
    }
  }, [category]);

  const fetchProducts = async () => {
    try {
      const res = await ProductService.getProducts({
        category,
        limit: 4,
      });

      setProducts(res.data.data.products);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="mt-20">
        <div className="mb-8">
          <span className="inline-block bg-[hsl(var(--mustard))] text-[hsl(var(--ink))] px-3 py-1 font-mono font-bold text-xs uppercase tracking-wider paper-border shadow-paper-sm">
            Curated Picks
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-[hsl(var(--primary))] mt-3">
            Related Products
          </h2>
        </div>

        <p className="font-mono text-sm uppercase tracking-wider text-[hsl(var(--ink))] animate-pulse">
          Loading Related Products...
        </p>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section className="mt-20">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <span className="inline-block bg-[hsl(var(--paper))] text-[hsl(var(--primary))] px-3 py-1 font-mono font-bold text-xs uppercase tracking-wider paper-border shadow-paper-sm">
            You May Also Like
          </span>

          <h2 className="font-display font-black text-3xl sm:text-4xl text-[hsl(var(--primary))] mt-3">
            Related Products
          </h2>
        </div>
      </div>

      <ProductGrid products={products} />
    </section>
  );
};

export default RelatedProducts;