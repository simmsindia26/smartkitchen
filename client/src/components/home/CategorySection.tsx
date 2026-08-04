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
    <section className="bg-[#FAFBF9] py-20 text-gray-800">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 px-4 py-1.5 text-xs font-semibold text-[#315C43] mb-3">
            <FiGrid className="h-3.5 w-3.5" />
            Categories
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Browse Collections
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-gray-600">
            Explore our handcrafted sustainable collections designed for everyday eco-friendly living.
          </p>
        </div>

        {/* Content / Skeleton Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? // Loading Skeletons
              Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm"
                >
                  <div className="h-64 w-full bg-gray-200" />
                  <div className="p-6 text-center space-y-3">
                    <div className="h-6 w-3/4 bg-gray-200 rounded mx-auto" />
                    <div className="h-4 w-1/2 bg-gray-200 rounded mx-auto" />
                    <div className="h-4 w-1/3 bg-gray-200 rounded mx-auto pt-2" />
                  </div>
                </div>
              ))
            : // Category Cards
              categories.map((category) => (
               <Link
  key={category._id}
  to={`/shop?category=${category.slug}`}
  className="group relative flex flex-col overflow-hidden rounded-3xl bg-white border border-gray-200/80 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-emerald-300"
>
                  {/* Image Container */}
                  <div className="relative h-64 w-full overflow-hidden bg-emerald-50/50">
                    <img
                      src={category.image?.url || "/placeholder.jpg"}
                      alt={category.name}
                      onError={(e) => {
                        // Fallback image if link fails
                        (e.target as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800";
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    
                    {/* Floating Product Count Badge */}
                    <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-semibold text-gray-800 shadow-xs">
                      <FiPackage className="h-3 w-3 text-[#315C43]" />
                      {category.productCount} Items
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6 text-center">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 transition-colors duration-200 group-hover:text-[#315C43]">
                        {category.name}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {category.productCount}{" "}
                        {category.productCount === 1 ? "Product" : "Products"}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-gray-100">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#315C43] transition-all group-hover:gap-3">
                        Explore Collection
                        <FiArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;