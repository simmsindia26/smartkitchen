import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiStar, FiArrowRight, FiPackage } from "react-icons/fi";
import api from "../../services/api";
import ProductGrid from "../product/ProductGrid";
import type { Product } from "../product/ProductCard";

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

const FestivalSection = () => {
  const [festival, setFestival] = useState<Festival | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFestival();
  }, []);

  const loadFestival = async () => {
    try {
      const res = await api.get("/festivals/current");
      if (res.data?.data?.festival) {
        setFestival(res.data.data.festival);
        setProducts(res.data.data.products || []);
      }
    } catch (err) {
      console.error("Failed to load current festival:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="bg-[#0C0D0E] py-14 text-white sm:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse overflow-hidden rounded-3xl border border-white/10 bg-[#14151B]">
            <div className="grid lg:grid-cols-2">
              <div className="h-64 sm:h-80 w-full bg-white/5 lg:h-auto" />
              <div className="flex flex-col justify-center p-6 sm:p-10 space-y-4">
                <div className="h-5 w-28 rounded-full bg-white/10" />
                <div className="h-8 w-3/4 rounded-lg bg-white/10" />
                <div className="h-14 w-full rounded bg-white/5" />
                <div className="h-10 w-36 rounded-xl bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!festival) return null;

  return (
    <section className="relative bg-[#0C0D0E] py-14 text-white sm:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Banner Card */}
        <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#131418]/90 backdrop-blur-xl shadow-xl transition-all duration-300 hover:border-[#E59819]/40">
          <div className="grid lg:grid-cols-2">
            <div className="relative h-64 sm:h-80 lg:h-auto overflow-hidden bg-black/40">
              <img
                src={festival.banner?.url || "/placeholder-festival.jpg"}
                alt={festival.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1533558701576-23c65e0272fb?auto=format&fit=crop&q=80&w=1000";
                }}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131418] via-transparent to-transparent lg:hidden" />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-12">
              <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E59819]">
                <FiStar className="h-3 w-3 fill-[#E59819]" />
                Current Festival
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                {festival.name}
              </h2>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#9CA3AF] max-w-md">
                {festival.description ||
                  "Celebrate this festival with our handcrafted eco-friendly products specially curated for you."}
              </p>

              <Link
                to={`/festivals/${festival.slug}`}
                className="mt-6 inline-flex w-full sm:w-fit items-center justify-center gap-2 rounded-xl bg-[#E59819] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-lg shadow-[#E59819]/25 transition hover:bg-[#F5A623] hover:shadow-[0_0_20px_rgba(229,152,25,0.4)]"
              >
                <span>Explore Collection</span>
                <FiArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="mt-14 sm:mt-18">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#E59819]">
                Festival Collection
              </p>
              <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white">
                Featured Products
              </h2>
            </div>

            <Link
              to={`/festivals/${festival.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E59819] hover:text-[#F5A623]"
            >
              <span>View All</span>
              <FiArrowRight size={13} />
            </Link>
          </div>

          {products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#14151B] p-8 text-center">
              <div className="mb-3 rounded-full bg-[#E59819]/15 p-3 text-[#E59819]">
                <FiPackage className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                Products Coming Soon
              </h3>
              <p className="mt-1 max-w-md text-xs text-[#9CA3AF]">
                We're currently preparing our special {festival.name} collection. Check back shortly!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FestivalSection;
