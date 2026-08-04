import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiStar, FiArrowRight } from "react-icons/fi";

import api from "../../services/api";
import ProductGrid from "../product/ProductGrid";

interface Product {
  _id: string;
  name: string;
  slug: string;
  images: {
    url: string;
    public_id: string;
  }[];
  price: number;
  discountPrice: number;
  stock: number;
  featured: boolean;
  rating: number;
}

const FeaturedProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await api.get("/products/featured");
      setProducts(res.data.data || []);
    } catch (err) {
      console.error("Failed to load featured products:", err);
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------------------------------------
  // LOADING SKELETON
  // ---------------------------------------------------------------------------
  if (loading) {
    return (
      <section className="bg-[#FAFBF9] py-20 text-gray-800">
        <div className="container mx-auto px-4 max-w-7xl">
          {/* Header Skeleton */}
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 animate-pulse">
            <div className="space-y-3">
              <div className="h-6 w-40 bg-gray-200 rounded-full" />
              <div className="h-10 w-64 md:w-80 bg-gray-200 rounded-lg" />
              <div className="h-4 w-full max-w-xl bg-gray-200 rounded" />
            </div>
            <div className="h-6 w-24 bg-gray-200 rounded" />
          </div>

          {/* Grid Skeleton */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-3xl bg-white border border-gray-100 p-4 shadow-sm"
              >
                <div className="h-64 w-full bg-gray-200 rounded-2xl" />
                <div className="mt-4 space-y-2">
                  <div className="h-5 w-3/4 bg-gray-200 rounded" />
                  <div className="h-4 w-1/2 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!products.length) return null;

  // ---------------------------------------------------------------------------
  // MAIN RENDER
  // ---------------------------------------------------------------------------
  return (
    <section className="bg-[#FAFBF9] py-20 text-gray-800">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 px-4 py-1.5 text-xs font-semibold text-[#315C43] mb-3">
              <FiStar className="h-3.5 w-3.5" />
              Handpicked Collection
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Featured Products
            </h2>
            <p className="mt-3 max-w-2xl text-base text-gray-600">
              Discover our most loved handcrafted eco-friendly products, specially selected for sustainability and everyday living.
            </p>
          </div>

          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 font-semibold text-[#315C43] transition-colors hover:text-[#274835] shrink-0"
          >
            View All Shop
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Product Grid */}
        <ProductGrid products={products} />
      </div>
    </section>
  );
};

export default FeaturedProducts;