import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiGrid, FiPackage } from "react-icons/fi";
import api from "../../services/api";

interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: {
    url?: string;
  };
  productCount: number;
}

const CategorySection = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await api.get("/categories/home");
      setCategories(res.data.data || []);
    } catch (err) {
      console.error("Failed to load home categories:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!loading && !categories.length) return null;

  return (
    <section className="relative bg-[#0C0D0E] py-14 text-white md:py-20">
      <div className="pointer-events-none absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#E59819]/5 blur-[120px]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <div className="mb-10 text-center md:mb-12">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E59819]">
            <FiGrid className="h-3 w-3" />
            Our Collections
          </div>

          <h2 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            Elevate Your <span className="text-gold-pure">Culinary Space</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
            Explore our thoughtfully engineered smart appliances, chef-grade cookware,
            and precision culinary tools designed for effortless modern cooking.
          </p>

          <div className="mx-auto mt-5 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-[#E59819]/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#E59819]" />
            <span className="h-px w-8 bg-[#E59819]/40" />
          </div>
        </div>

        {/* CATEGORY GRID */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-4 lg:gap-5">
          {loading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#14151B] p-3 animate-pulse"
              >
                <div className="h-40 w-full rounded-xl bg-white/5" />
                <div className="mt-3 space-y-2">
                  <div className="mx-auto h-4 w-3/4 rounded bg-white/10" />
                  <div className="mx-auto h-3 w-1/2 rounded bg-white/5" />
                </div>
              </div>
            ))
          ) : (
            categories.map((category) => (
              <Link
                key={category._id}
                to={`/shop?category=${category.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131418]/90 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#E59819]/50 hover:shadow-[0_8px_25px_rgba(229,152,25,0.14)]"
              >
                <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-gradient-to-b from-[#1C1E24] to-[#121317]">
                  <img
                    src={category.image?.url || "/placeholder.jpg"}
                    alt={category.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800";
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131418] via-transparent to-transparent opacity-80" />

                  <div className="absolute right-2.5 top-2.5">
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[10px] font-medium text-[#E59819] backdrop-blur-md">
                      <FiPackage className="h-3 w-3" />
                      {category.productCount}{" "}
                      {category.productCount === 1 ? "Product" : "Products"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-white transition-colors duration-200 group-hover:text-[#E59819] sm:text-base">
                        {category.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#9CA3AF]">
                        {category.productCount}{" "}
                        {category.productCount === 1 ? "natural product" : "natural products"}
                      </p>
                    </div>

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] transition-all duration-300 group-hover:bg-[#E59819] group-hover:text-black">
                      <FiArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="h-0.5 w-6 rounded-full bg-[#E59819] transition-all duration-300 group-hover:w-10" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF] group-hover:text-white">
                      Explore Collection
                    </span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        {/* VIEW ALL */}
        {!loading && categories.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all hover:border-[#E59819] hover:bg-[#E59819] hover:text-black"
            >
              <span>View All Collections</span>
              <FiArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategorySection;
