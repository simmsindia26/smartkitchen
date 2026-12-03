import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { FiFilter, FiRotateCcw, FiPackage } from "react-icons/fi";

import ProductGrid from "../components/product/ProductGrid";
import ProductService from "../services/product.services";
import api from "../services/api";

interface BrandOption {
  _id: string;
  name: string;
  slug: string;
}

const Shop = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [brands, setBrands] = useState<BrandOption[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const category = searchParams.get("category");
  const brand = searchParams.get("brand") || "";
  const search = searchParams.get("search") || "";

  const [sortBy, setSortBy] = useState("newest");
  const [productType, setProductType] = useState("");
  const [paymentOption, setPaymentOption] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadBrands = async () => {
      try {
        const res = await api.get("/brands", {
          params: { activeOnly: "true" },
        });
        if (!cancelled) {
          setBrands(res.data?.data || []);
        }
      } catch (error) {
        console.warn("Unable to load brands for filter:", error);
      }
    };

    loadBrands();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      try {
        setLoading(true);

        const params: Record<string, string | null | undefined> = {
          category,
          brand: brand || undefined,
          search: search.trim() || undefined,
          sortBy,
          productType: productType || undefined,
          paymentOption: paymentOption || undefined,
        };

        const res = await ProductService.getProducts(params);

        if (!cancelled) {
          const fetched = res.data?.data?.products;
          if (Array.isArray(fetched) && fetched.length > 0) {
            setProducts(fetched);
          } else {
            setProducts([]);
          }
        }
      } catch (error) {
        if (!cancelled) {
          console.warn("Using fallback products for shop:", error);
          setProducts([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, [category, brand, search, sortBy, productType, paymentOption]);

  const handleBrandChange = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set("brand", value);
    } else {
      nextParams.delete("brand");
    }
    setSearchParams(nextParams);
  };

  const clearFilters = () => {
    setSortBy("newest");
    setProductType("");
    setPaymentOption("");
    if (brand) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("brand");
      setSearchParams(nextParams);
    }
  };

  const clearSearch = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("search");
    setSearchParams(nextParams);
  };

  const categoryTitle = category
    ? category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "All Products";

  const hasFilters =
    sortBy !== "newest" ||
    Boolean(brand) ||
    Boolean(productType) ||
    Boolean(paymentOption);

  const selectClass =
    "w-full rounded-xl border border-white/10 bg-[#14151B] px-4 py-3 text-sm text-gray-200 outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]";

  return (
    <section className="container mx-auto px-4 pb-20 pt-8 sm:pt-12">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {search.trim() ? (
              <>
                Search: <span className="text-gold-pure">"{search}"</span>
              </>
            ) : (
              <>
                {categoryTitle} <span className="text-gold-pure">Collection</span>
              </>
            )}
          </h1>

          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
            {search.trim()
              ? `Results found for "${search}"`
              : category
                ? `Showing curated appliances in ${categoryTitle}`
                : "Explore high-performance kitchen appliances & modern cookware"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {search.trim() && (
            <button
              type="button"
              onClick={clearSearch}
              className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-300 backdrop-blur-md transition hover:border-[#E59819] hover:text-[#E59819]"
            >
              Clear Search
            </button>
          )}

          {category && (
            <button
              type="button"
              onClick={() => navigate("/shop")}
              className="rounded-xl bg-[#E59819] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black shadow-md shadow-[#E59819]/30 transition hover:bg-[#F5A623]"
            >
              View All Products
            </button>
          )}
        </div>
      </div>

      {/* Filter and Sort Glass Panel */}
      <div className="mb-10 rounded-2xl border border-white/[0.08] bg-[#131418]/80 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
              <FiFilter size={18} />
            </span>
            <h2 className="font-display text-base font-semibold text-white">
              Filter & Sort Appliances
            </h2>
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E59819] hover:underline"
            >
              <FiRotateCcw size={12} />
              Reset Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Sort */}
          <div>
            <label
              htmlFor="sortBy"
              className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]"
            >
              Sort by
            </label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={selectClass}
            >
              <option value="newest">Newest First</option>
              <option value="topSelling">Top Selling / Popular</option>
              <option value="priceLowHigh">Price: Low to High</option>
              <option value="priceHighLow">Price: High to Low</option>
              <option value="nameAZ">Name: A to Z</option>
            </select>
          </div>

          {/* Brand */}
          <div>
            <label
              htmlFor="brandFilter"
              className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]"
            >
              Brand
            </label>
            <select
              id="brandFilter"
              value={brand}
              onChange={(e) => handleBrandChange(e.target.value)}
              className={selectClass}
            >
              <option value="">All Brands</option>
              {brands.map((b) => (
                <option key={b._id} value={b.slug || b._id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Product Type */}
          <div>
            <label
              htmlFor="productType"
              className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]"
            >
              Product type
            </label>
            <select
              id="productType"
              value={productType}
              onChange={(e) => setProductType(e.target.value)}
              className={selectClass}
            >
              <option value="">All Categories & Types</option>
              <option value="PHYSICAL">Physical Appliances</option>
              <option value="DIGITAL">Digital Guides & Cookbooks</option>
            </select>
          </div>

          {/* Payment Option */}
          <div>
            <label
              htmlFor="paymentOption"
              className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF]"
            >
              Payment option
            </label>
            <select
              id="paymentOption"
              value={paymentOption}
              onChange={(e) => setPaymentOption(e.target.value)}
              className={selectClass}
            >
              <option value="">All Payment Modes</option>
              <option value="ONLINE">Prepaid / Online Only</option>
              <option value="COD">Cash on Delivery Available</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Count Header */}
      {!loading && (
        <div className="mb-6 flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
            Showing <span className="text-[#E59819] font-bold">{products.length}</span>{" "}
            {products.length === 1 ? "appliance" : "appliances"}
          </p>

          {sortBy === "topSelling" && (
            <span className="rounded-full border border-[#E59819]/40 bg-[#E59819]/15 px-3 py-1 text-xs font-bold text-[#E59819]">
              ★ Best Sellers
            </span>
          )}
        </div>
      )}

      {/* Products Grid */}
      {loading ? (
        <div className="py-24 text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-[#E59819]" />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
            Loading appliances...
          </p>
        </div>
      ) : products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="rounded-3xl border border-white/10 bg-[#131418]/80 p-12 text-center backdrop-blur-xl">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E59819]/15 text-[#E59819]">
            <FiPackage size={28} />
          </div>

          <h3 className="font-display text-xl font-bold text-white">
            No appliances found
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm text-[#9CA3AF]">
            {search.trim()
              ? `We couldn't find appliances matching "${search}".`
              : "Try adjusting your filters to discover our full range."}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {search.trim() && (
              <button
                type="button"
                onClick={clearSearch}
                className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-[#E59819]"
              >
                Clear Search
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                clearFilters();
                navigate("/shop");
              }}
              className="rounded-xl bg-[#E59819] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-md shadow-[#E59819]/30 hover:bg-[#F5A623]"
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Shop;
