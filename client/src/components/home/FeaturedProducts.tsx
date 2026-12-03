import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiStar, FiArrowRight } from "react-icons/fi";

import api from "../../services/api";
import ProductGrid from "../product/ProductGrid";
import type { Product } from "../product/ProductCard";

const FeaturedProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await api.get("/products/featured");
      const data = res.data?.data;
      if (Array.isArray(data)) {
        setProducts(data);
      }
    } catch (err) {
      console.error("Failed to load featured products:", err);
    } finally {
      setLoading(false);
    }
  };

  // Loading skeleton
  if (loading) {
    return (
      <section className="bg-[#0C0D0E] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex animate-pulse flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2">
              <div className="h-5 w-36 rounded-full bg-white/10" />
              <div className="h-8 w-60 rounded-lg bg-white/10 sm:h-10 sm:w-72" />
              <div className="h-3.5 w-full max-w-md rounded bg-white/5" />
            </div>
            <div className="h-4 w-24 rounded bg-white/10" />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-[#14151B] p-3"
              >
                <div className="h-36 sm:h-40 md:h-44 w-full rounded-xl bg-white/5" />
                <div className="mt-3 space-y-2">
                  <div className="h-4 w-3/4 rounded bg-white/10" />
                  <div className="h-3.5 w-1/2 rounded bg-white/5" />
                  <div className="h-8 w-full rounded-xl bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!products.length) return null;

  return (
    <section className="relative bg-[#121316] py-14 text-white sm:py-20">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-[#E59819]/5 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E59819]">
              <FiStar className="h-3 w-3 fill-[#E59819]" />
              Handpicked Collection
            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
              Featured <span className="text-gold-pure">Products</span>
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
              Discover our most loved handcrafted eco-friendly products, specially
              selected for sustainability and everyday living.
            </p>
          </div>

          <Link
            to="/shop"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:border-[#E59819] hover:bg-[#E59819] hover:text-black hover:shadow-[0_0_20px_rgba(229,152,25,0.35)]"
          >
            <span>Explore All Products</span>
            <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Product grid with reduced compact box sizes */}
        <ProductGrid products={products} />

        {/* Section Divider Accent */}
        <div className="mt-12 flex items-center justify-center gap-3 sm:mt-14">
          <span className="h-px w-10 bg-white/10" />
          <FiStar className="h-3 w-3 text-[#E59819]" />
          <span className="text-[10px] font-medium uppercase tracking-widest text-[#9CA3AF]">
            Authentic & Sustainable
          </span>
          <span className="h-px w-10 bg-white/10" />
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
