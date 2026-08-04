import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiStar, FiArrowRight, FiPackage } from "react-icons/fi";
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
  featured: boolean;
  stock: number;
  rating: number;
}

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
      setFestival(res.data.data.festival);
      setProducts(res.data.data.products || []);
    } catch (err) {
      console.error("Failed to load current festival:", err);
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------------------------------------
  // LOADING SKELETON
  // ---------------------------------------------------------------------------
  if (loading) {
    return (
      <section className="bg-[#FAFBF9] py-12 md:py-20 text-gray-800">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="animate-pulse overflow-hidden rounded-2xl md:rounded-[40px] bg-white border border-gray-100 shadow-sm">
            <div className="grid lg:grid-cols-2">
              <div className="h-64 sm:h-80 w-full bg-gray-200 lg:h-auto" />
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-14 space-y-4 md:space-y-6">
                <div className="h-5 w-28 bg-gray-200 rounded-full" />
                <div className="h-10 w-3/4 bg-gray-200 rounded-lg" />
                <div className="h-16 w-full bg-gray-200 rounded-lg" />
                <div className="h-12 w-40 bg-gray-200 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!festival) return null;

  // ---------------------------------------------------------------------------
  // MAIN RENDER
  // ---------------------------------------------------------------------------
  return (
    <section className="bg-[#FAFBF9] py-12 md:py-20 text-gray-800">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Banner Card */}
        <div className="overflow-hidden rounded-2xl md:rounded-[40px] bg-white border border-gray-200/80 shadow-sm transition-shadow hover:shadow-lg duration-300">
          <div className="grid lg:grid-cols-2">
            
            {/* Image Side */}
            <div className="relative h-64 sm:h-80 lg:h-auto overflow-hidden bg-emerald-50">
              <img
                src={festival.banner?.url || "/placeholder-festival.jpg"}
                alt={festival.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://images.unsplash.com/photo-1533558701576-23c65e0272fb?auto=format&fit=crop&q=80&w=1000";
                }}
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Content Side */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-14">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-100/80 px-3.5 py-1 md:px-4 md:py-1.5 text-[10px] md:text-xs font-semibold uppercase tracking-widest text-[#315C43] mb-3 md:mb-4">
                <FiStar className="h-3 w-3 md:h-3.5 md:w-3.5" />
                Current Festival
              </div>

              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                {festival.name}
              </h2>

              <p className="mt-3 md:mt-5 text-sm sm:text-base leading-relaxed text-gray-600 max-w-md">
                {festival.description ||
                  "Celebrate this festival with our handcrafted eco-friendly products specially curated for you."}
              </p>

              <Link
                to={`/festivals/${festival.slug}`}
                className="group mt-6 md:mt-10 inline-flex w-full sm:w-fit justify-center sm:justify-start items-center gap-2 rounded-xl bg-[#315C43] px-6 sm:px-8 py-3.5 md:py-4 text-sm md:text-base font-semibold text-white shadow-xs transition-all duration-300 hover:bg-[#274835] hover:-translate-y-1"
              >
                Explore Collection
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="mt-16 md:mt-24">
          <div className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-semibold text-[#315C43] mb-1 md:mb-2 uppercase tracking-wider text-xs md:text-sm">
                Festival Collection
              </p>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Featured Products
              </h2>
            </div>

            <Link
              to={`/festivals/${festival.slug}`}
              className="inline-flex items-center gap-2 font-semibold text-[#315C43] transition-colors hover:text-[#274835] text-sm md:text-base"
            >
              View All <FiArrowRight />
            </Link>
          </div>

          {products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl md:rounded-3xl bg-white border border-gray-100 p-8 md:p-16 text-center shadow-sm">
              <div className="mb-4 rounded-full bg-emerald-50 p-4 text-[#315C43]">
                <FiPackage className="h-7 w-7 md:h-8 md:w-8" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900" style={{ fontFamily: "Playfair Display, serif" }}>
                Products Coming Soon
              </h3>
              <p className="mt-2 md:mt-3 max-w-md text-sm md:text-base text-gray-500">
                We're currently preparing our special {festival.name} collection. Check back shortly for exclusive handcrafted items!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FestivalSection;