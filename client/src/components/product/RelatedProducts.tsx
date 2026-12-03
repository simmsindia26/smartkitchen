import { useEffect, useState } from "react";
import { FiSun } from "react-icons/fi";
import ProductGrid from "./ProductGrid";
import ProductService from "../../services/product.services";
import type { Product } from "./ProductCard";

interface Props {
  category: string;
}

const RelatedProducts = ({ category }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (category) {
      fetchProducts();
    } else {
      setProducts([]);
      setLoading(false);
    }
  }, [category]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await ProductService.getProducts({
        category,
        limit: 4,
      });

      setProducts(res.data.data.products || []);
    } catch (error) {
      console.error("Failed to fetch related products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- Loading State ---------------- */

  if (loading) {
    return (
      <section className="mt-20 border-t border-white/10 pt-12">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
              <FiSun size={15} />
            </div>

            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E59819]">
              Curated For You
            </span>
          </div>

          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Related Products
          </h2>

          <div className="mt-3 h-1 w-16 rounded-full bg-[#C6A548]" />
        </div>

        {/* Loading Skeletons */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#131418]/85 text-white"
            >
              <div className="aspect-square animate-pulse bg-[#14151B]" />

              <div className="space-y-3 p-4">
                <div className="h-3 w-20 animate-pulse rounded bg-[#E8EAD9]" />

                <div className="h-5 w-4/5 animate-pulse rounded bg-[#E8EAD9]" />

                <div className="h-4 w-2/5 animate-pulse rounded bg-[#14151B]" />

                <div className="h-10 w-full animate-pulse rounded-lg bg-[#14151B]" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  /* ---------------- Empty State ---------------- */

  if (products.length === 0) {
    return null;
  }

  /* ---------------- Main Section ---------------- */

  return (
    <section className="mt-20 border-t border-white/10 pt-12">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
              <FiSun size={15} />
            </div>

            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E59819]">
              You May Also Like
            </span>
          </div>

          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Related Products
          </h2>

          <div className="mt-3 h-1 w-16 rounded-full bg-[#C6A548]" />

          <p className="mt-4 max-w-xl text-sm leading-6 text-[#9CA3AF]">
            Discover more natural and thoughtfully selected products from
            this collection.
          </p>
        </div>

        {/* Product Count */}
        <div className="flex items-center gap-2 self-start rounded-full border border-white/10 bg-[#14151B] px-4 py-2 sm:self-auto">
          <FiSun size={14} className="text-[#C6A548]" />

          <span className="text-xs font-medium text-[#6F756A]">
            {products.length}{" "}
            {products.length === 1 ? "product" : "products"}
          </span>
        </div>
      </div>

      {/* Products */}
      <ProductGrid products={products} />

      {/* Bottom Accent */}
      <div className="mt-10 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-[#E4E2D5]" />

        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
          <FiSun size={13} />
        </span>

        <span className="h-px w-12 bg-[#E4E2D5]" />
      </div>
    </section>
  );
};

export default RelatedProducts;
