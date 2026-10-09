import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiSun,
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
    if (slug) {
      fetchFestival();
    }
  }, [slug]);

  const fetchFestival = async () => {
    try {
      const res = await api.get(`/festivals/${slug}`);

      const { festival, products } = res.data.data;

      console.log("Festival:", festival);
      console.log("Products:", products);

      setFestival(festival);
      setProducts(products || []);
    } catch (error) {
      console.error("Failed to fetch festival:", error);
      setFestival(null);
    } finally {
      setLoading(false);
    }
  };

  /**
   * ----------------------------------------
   * FORMAT DATE
   * ----------------------------------------
   */
  const formatDate = (date: string) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  /**
   * ----------------------------------------
   * LOADING
   * ----------------------------------------
   */
  if (loading) {
    return (
      <section className="min-h-screen bg-[#FFFDF5] px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="w-full max-w-sm rounded-2xl border border-[#E4E2D5] bg-white p-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F8EA]">
                <FiSun
                  size={28}
                  className="animate-pulse text-[#6C7E32]"
                />
              </div>

              <h2 className="mt-6 font-display text-2xl font-semibold text-[#294536]">
                Preparing Collection
              </h2>

              <p className="mt-2 text-sm text-[#737A70]">
                Loading festival details and products...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /**
   * ----------------------------------------
   * NOT FOUND
   * ----------------------------------------
   */
  if (!festival) {
    return (
      <section className="min-h-screen bg-[#FFFDF5] px-4 py-20">
        <div className="mx-auto flex min-h-[500px] max-w-7xl items-center justify-center">
          <div className="w-full max-w-md rounded-2xl border border-[#E4E2D5] bg-white p-10 text-center md:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F8EA]">
              <FiSun
                size={27}
                className="text-[#6C7E32]"
              />
            </div>

            <h2 className="mt-6 font-display text-3xl font-semibold text-[#294536]">
              Festival Not Found
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#737A70]">
              The collection you're looking for does not exist or
              may have ended.
            </p>

            <Link
              to="/festivals"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#294536] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20392B]"
            >
              <FiArrowLeft size={16} />
              Back to Festivals
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#FFFDF5] px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl">
        {/* =========================================
            BACK LINK
        ========================================= */}
        <Link
          to="/festivals"
          className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-[#6C7E32] transition hover:text-[#294536]"
        >
          <FiArrowLeft size={16} />
          Back to Festivals
        </Link>

        {/* =========================================
            FESTIVAL HERO
        ========================================= */}
        <div className="overflow-hidden rounded-2xl border border-[#E4E2D5] bg-white">
          {/* Banner */}
          <div className="relative overflow-hidden bg-[#F5F8EA]">
            {festival.banner?.url ? (
              <img
                src={festival.banner.url}
                alt={festival.name}
                className="h-[280px] w-full object-cover sm:h-[380px] lg:h-[460px]"
              />
            ) : (
              <div className="flex h-[280px] items-center justify-center sm:h-[380px] lg:h-[460px]">
                <FiSun
                  size={50}
                  className="text-[#6C7E32]"
                />
              </div>
            )}

            {/* Soft overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#294536]/30 via-transparent to-transparent" />

            {/* Festival badge */}
            <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#294536] backdrop-blur-sm">
                <FiSun size={13} />
                Festival Collection
              </span>
            </div>
          </div>

          {/* Festival details */}
          <div className="p-6 sm:p-9 lg:p-10">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C7E32]">
                Seasonal Collection
              </p>

              <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#294536] sm:text-4xl lg:text-5xl">
                {festival.name}
              </h1>

              <p className="mt-5 text-sm leading-7 text-[#737A70] sm:text-base">
                {festival.description}
              </p>
            </div>

            {/* Festival information */}
            {(festival.startDate || festival.endDate) && (
              <div className="mt-8 grid gap-4 border-t border-[#E8E7DC] pt-7 sm:grid-cols-2">
                {festival.startDate && (
                  <div className="flex items-center gap-3 rounded-xl bg-[#F5F8EA] p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                      <FiCalendar
                        size={17}
                        className="text-[#6C7E32]"
                      />
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#858B7E]">
                        Collection Starts
                      </p>

                      <p className="mt-1 text-sm font-medium text-[#294536]">
                        {formatDate(festival.startDate)}
                      </p>
                    </div>
                  </div>
                )}

                {festival.endDate && (
                  <div className="flex items-center gap-3 rounded-xl bg-[#FBF6DF] p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                      <FiCalendar
                        size={17}
                        className="text-[#C6A548]"
                      />
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#858B7E]">
                        Collection Ends
                      </p>

                      <p className="mt-1 text-sm font-medium text-[#294536]">
                        {formatDate(festival.endDate)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* =========================================
            PRODUCTS SECTION
        ========================================= */}
        <div className="mt-14 sm:mt-18">
          <div className="mb-7 flex flex-col gap-4 border-b border-[#E4E2D5] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#6C7E32]">
                <FiShoppingBag size={14} />
                <span>Curated Collection</span>
              </div>

              <h2 className="mt-2 font-display text-3xl font-semibold text-[#294536] sm:text-4xl">
                Festival Products
              </h2>

              <p className="mt-2 text-sm text-[#737A70]">
                Explore products specially selected for this
                collection.
              </p>
            </div>

            {products.length > 0 && (
              <div className="inline-flex w-fit items-center rounded-full bg-[#F5F8EA] px-4 py-2 text-xs font-medium text-[#5D694E]">
                {products.length}{" "}
                {products.length === 1 ? "product" : "products"}
              </div>
            )}
          </div>

          {/* Products */}
          {products.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D8DACB] bg-white p-12 text-center sm:p-16">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F8EA]">
                <FiShoppingBag
                  size={26}
                  className="text-[#6C7E32]"
                />
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-[#294536]">
                No Products Available
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#737A70]">
                Products will be added to this festival collection
                soon. Please check back later.
              </p>

              <Link
                to="/shop"
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#294536] px-5 py-3 text-sm font-semibold text-[#294536] transition hover:bg-[#294536] hover:text-white"
              >
                Explore Shop
                <FiArrowLeft
                  size={15}
                  className="rotate-180"
                />
              </Link>
            </div>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>

        {/* =========================================
            BOTTOM ACCENT
        ========================================= */}
        <div className="mt-14 flex items-center justify-center gap-3 text-[#6C7E32]">
          <div className="h-px w-16 bg-[#DDE3C8]" />
          <FiSun size={15} />
          <div className="h-px w-16 bg-[#DDE3C8]" />
        </div>
      </div>
    </section>
  );
};

export default Festival;
