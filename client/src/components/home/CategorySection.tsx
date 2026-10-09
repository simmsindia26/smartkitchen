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
    <section className="bg-[#FFFDF5] py-16 md:py-20 text-[#294536]">
      <div className="container mx-auto max-w-7xl px-4">

        {/* =========================
            SECTION HEADER
        ========================== */}
        <div className="mb-12 text-center">

          {/* Small Label */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D9E5B6] bg-[#F2F7DF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#55752F]">
            <FiGrid className="h-3.5 w-3.5" />
            Our Collections
          </div>

          {/* Heading */}
          <h2
            className="text-3xl font-bold leading-tight text-[#294536] sm:text-4xl md:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Discover Nature's Goodness
          </h2>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#6B756A] sm:text-base">
            Explore our thoughtfully curated Ayurvedic and natural collections,
            crafted to bring the goodness of nature into your everyday life.
          </p>

          {/* Decorative Element */}
          <div className="mx-auto mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#D9C76C]" />
            <span className="h-2 w-2 rounded-full bg-[#C89B3C]" />
            <span className="h-px w-10 bg-[#D9C76C]" />
          </div>
        </div>

        {/* =========================
            CATEGORY GRID
        ========================== */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {loading ? (
            /* =========================
               SKELETON
            ========================== */
            Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden border border-[#E8E5D6] bg-white shadow-sm"
              >
                <div className="h-60 animate-pulse bg-[#E9E8DD]" />

                <div className="space-y-3 p-5">
                  <div className="mx-auto h-5 w-3/4 animate-pulse bg-[#E9E8DD]" />
                  <div className="mx-auto h-4 w-1/2 animate-pulse bg-[#E9E8DD]" />
                  <div className="mx-auto h-4 w-1/3 animate-pulse bg-[#E9E8DD]" />
                </div>
              </div>
            ))
          ) : (
            categories.map((category, index) => {

              /*
               * Alternating soft Ayurvedic backgrounds
               * to make the grid more vibrant.
               */
              const backgrounds = [
                "bg-[#F1F6E5]",
                "bg-[#FFF5D8]",
                "bg-[#F8EDE3]",
                "bg-[#E8F2ED]",
              ];

              const bgColor =
                backgrounds[index % backgrounds.length];

              return (
                <Link
                  key={category._id}
                  to={`/shop?category=${category.slug}`}
                  className="group relative overflow-hidden border border-[#E5E1D2] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B9C98C] hover:shadow-[0_12px_35px_rgba(65,85,48,0.12)]"
                >
                  {/* =========================
                      IMAGE
                  ========================== */}
                  <div
                    className={`relative h-60 w-full overflow-hidden ${bgColor}`}
                  >
                    <img
                      src={
                        category.image?.url ||
                        "/placeholder.jpg"
                      }
                      alt={category.name}
                      onError={(e) => {
                        const target =
                          e.target as HTMLImageElement;

                        target.src =
                          "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800";
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Soft image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#263D2E]/35 via-transparent to-transparent opacity-60" />

                    {/* Product Count */}
                    <div className="absolute right-4 top-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-xs font-medium text-[#40583E] shadow-sm backdrop-blur-sm">
                        <FiPackage className="h-3.5 w-3.5 text-[#8B7028]" />

                        {category.productCount}{" "}
                        {category.productCount === 1
                          ? "Product"
                          : "Products"}
                      </span>
                    </div>
                  </div>

                  {/* =========================
                      CONTENT
                  ========================== */}
                  <div className="px-5 py-5">

                    <div className="flex items-start justify-between gap-4">

                      <div>
                        <h3 className="text-lg font-semibold text-[#294536] transition-colors duration-200 group-hover:text-[#6C7E32]">
                          {category.name}
                        </h3>

                        <p className="mt-1 text-sm text-[#858B7E]">
                          {category.productCount}{" "}
                          {category.productCount === 1
                            ? "natural product"
                            : "natural products"}
                        </p>
                      </div>

                      {/* Arrow */}
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE3C8] bg-[#F7F9ED] text-[#64783A] transition-all duration-300 group-hover:border-[#B8C98C] group-hover:bg-[#EAF1D7]">
                        <FiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>

                    {/* Bottom Accent */}
                    <div className="mt-5 flex items-center gap-2">
                      <span className="h-1 w-8 rounded-full bg-[#C6A548] transition-all duration-300 group-hover:w-12" />

                      <span className="text-xs font-semibold uppercase tracking-wider text-[#71805B]">
                        Explore Collection
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </div>

        {/* =========================
            VIEW ALL
        ========================== */}
        {!loading && categories.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 border-b border-[#7B8D4A] pb-1 text-sm font-semibold text-[#536A35] transition-all hover:gap-3 hover:text-[#294536]"
            >
              View All Collections
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default CategorySection;
