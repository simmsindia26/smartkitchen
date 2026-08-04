import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import ProductGrid from "../components/product/ProductGrid";
import ProductService from "../services/product.services";

const Shop = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const category = searchParams.get("category");

  useEffect(() => {
    loadProducts();
  }, [category]);

  const loadProducts = async () => {
    try {
      setLoading(true);

      const res = await ProductService.getProducts({
        category,
      });

      setProducts(res.data.data.products || []);
    } catch (error) {
      console.error("Failed to load products:", error);
    } finally {
      setLoading(false);
    }
  };

  const categoryTitle = category
    ? category
        .split("-")
        .map(
          (word) =>
            word.charAt(0).toUpperCase() +
            word.slice(1)
        )
        .join(" ")
    : "Shop All Products";

  return (
    <section className="container mx-auto px-4 py-20 pt-20 sm:py-16">
      {/* Header */}
      <div className="mb-10 border-b border-[hsl(var(--ink))/0.15] pb-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[hsl(var(--ink))]">
            {categoryTitle}
          </h1>

          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-[hsl(var(--ink))/0.6]">
            {category
              ? `Showing products from ${categoryTitle}`
              : "Discover our full collection"}
          </p>
        </div>

        {category && (
          <button
            onClick={() => navigate("/shop")}
            className="rounded-xl bg-[#315C43] px-5 py-3 text-white font-semibold hover:bg-[#274835]"
          >
            View All Products
          </button>
        )}
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <p className="font-mono uppercase tracking-wider">
            Loading Products...
          </p>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </section>
  );
};

export default Shop;