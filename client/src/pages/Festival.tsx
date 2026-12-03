import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiShoppingBag,
  FiCalendar,
  } from "react-icons/fi";
import api from "../services/api";
import ProductGrid from "../components/product/ProductGrid";
import type { Product } from "../components/product/ProductCard";

interface Festival {
  _id: string;
  name: string;
  slug: string;
  description: string;
  banner: {
    url: string;
  };
  startDate: string;
  endDate: string;
}

const Festival = () => {
  const { slug } = useParams();
  const [festival, setFestival] = useState<Festival | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFestival();
  }, [slug]);

  const fetchFestival = async () => {
    try {
      const res = await api.get(`/festivals/${slug}`);
      const data = res.data?.data;
      if (data?.festival) {
        setFestival(data.festival);
        setProducts(data.products || []);
      }
    } catch (error) {
      console.warn("Failed to fetch festival:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: string) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <section className="min-h-screen bg-[#0C0D0E] px-4 py-20 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-[#E59819]" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
            Loading Festival Collection...
          </p>
        </div>
      </section>
    );
  }

  if (!festival) {
    return (
      <section className="min-h-screen bg-[#0C0D0E] px-4 py-20 text-white">
        <div className="mx-auto max-w-md text-center">
          <h2 className="font-display text-2xl font-bold text-white">
            Festival Not Found
          </h2>
          <p className="mt-2 text-xs text-[#9CA3AF]">
            The festival you are looking for is currently unavailable.
          </p>
          <Link
            to="/festivals"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E59819] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black"
          >
            <FiArrowLeft size={14} /> Back to Festivals
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-[#0C0D0E] text-white">
      {/* Banner */}
      <div className="relative overflow-hidden border-b border-white/[0.08] bg-[#0E0F13] py-14 sm:py-20">
        <div className="container relative z-10 mx-auto max-w-5xl px-4">
          <Link
            to="/festivals"
            className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E59819] hover:underline"
          >
            <FiArrowLeft size={14} /> All Festivals
          </Link>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            {festival.name}
          </h1>

          <p className="mt-3 max-w-2xl text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
            {festival.description}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-[#E59819]">
            <FiCalendar size={13} />
            <span>
              {formatDate(festival.startDate)} - {formatDate(festival.endDate)}
            </span>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Festival Products ({products.length})
          </h2>
        </div>

        {products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="rounded-3xl border border-white/10 bg-[#14151B] p-12 text-center">
            <FiShoppingBag className="mx-auto h-10 w-10 text-[#E59819]" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">
              No Products Added Yet
            </h3>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Check back soon for products in this collection.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Festival;
