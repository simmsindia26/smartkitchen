import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiDownload,
  FiSearch,
  FiArrowRight,
  FiFileText,
  FiVideo,
  FiMusic,
  FiArchive,
  FiBookOpen,
} from "react-icons/fi";
import api from "../services/api";

interface Category {
  _id: string;
  name: string;
  slug?: string;
}

interface DigitalProduct {
  _id: string;
  name: string;
  slug: string;
  shortDescription?: string;
  description?: string;

  images: {
    url: string;
  }[];

  price: number;
  discountPrice: number;

  productType: "DIGITAL";

  digitalProduct?: {
    fileType?: string;
    fileName?: string;
    fileSize?: number;
    duration?: number;
  };

  category?: Category | string;

  featured?: boolean;

  rating?: number;
  numReviews?: number;
}

const getFileIcon = (fileType?: string) => {
  switch (fileType) {
    case "PDF":
    case "DOCUMENT":
    case "EBOOK":
      return <FiFileText size={14} />;

    case "VIDEO":
      return <FiVideo size={14} />;

    case "AUDIO":
      return <FiMusic size={14} />;

    case "ZIP":
      return <FiArchive size={14} />;

    default:
      return <FiDownload size={14} />;
  }
};

const formatFileSize = (bytes?: number) => {
  if (!bytes || bytes <= 0) {
    return "";
  }

  const units = ["B", "KB", "MB", "GB"];

  let size = bytes;
  let index = 0;

  while (size >= 1024 && index < units.length - 1) {
    size /= 1024;
    index++;
  }

  return `${size.toFixed(size >= 10 || index === 0 ? 0 : 1)} ${
    units[index]
  }`;
};

const DigitalProducts = () => {
  const [products, setProducts] = useState<DigitalProduct[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("");

  const fetchDigitalProducts = async () => {
    try {
      setLoading(true);

      const res = await api.get("/products", {
        params: {
          productType: "DIGITAL",
          status: "PUBLISHED",
        },
      });

      const data = res.data.data || res.data.products || [];

      setProducts(
        data.filter(
          (product: DigitalProduct) =>
            product.productType === "DIGITAL"
        )
      );
    } catch (error) {
      console.error("Failed to load digital products", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");

      const data =
        res.data.data ||
        res.data.categories ||
        [];

      setCategories(data);
    } catch (error) {
      console.error("Failed to load categories", error);
    }
  };

  useEffect(() => {
    fetchDigitalProducts();
    fetchCategories();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchMatch =
        !search ||
        product.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        product.shortDescription
          ?.toLowerCase()
          .includes(search.toLowerCase());

      let categoryMatch = true;

      if (selectedCategory) {
        const categoryId =
          typeof product.category === "string"
            ? product.category
            : product.category?._id;

        categoryMatch = categoryId === selectedCategory;
      }

      return searchMatch && categoryMatch;
    });
  }, [products, search, selectedCategory]);

  return (
    <section className="min-h-screen bg-[hsl(var(--background))]">
      {/* ===================================================== */}
      {/* HERO */}
      {/* ===================================================== */}

      <div className="container mx-auto px-4 pt-16 md:pt-24 max-w-7xl">
        <div className="relative overflow-hidden bg-[hsl(var(--paper))] paper-border shadow-paper">
          <div className="grid gap-10 p-8 md:grid-cols-2 md:p-14">
            {/* Text */}
            <div className="flex flex-col justify-center">
              <div className="mb-5 inline-flex w-fit items-center gap-2 bg-[hsl(var(--mustard))] px-4 py-2 paper-border font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))]">
                <FiDownload size={14} />
                Digital Collection
              </div>

              <h1
                className="text-5xl font-black leading-[0.95] text-[hsl(var(--ink))] md:text-7xl"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                Knowledge.
                <br />
                Creativity.
                <br />
                <span className="text-[hsl(var(--primary))]">
                  Delivered Digitally.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-gray-600">
                Explore our collection of digital products,
                downloadable resources, ebooks, guides,
                templates and more.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 bg-[hsl(var(--background))] px-4 py-3 paper-border font-mono text-[10px] font-bold uppercase">
                  <FiDownload size={14} />
                  Instant Access
                </div>

                <div className="flex items-center gap-2 bg-[hsl(var(--background))] px-4 py-3 paper-border font-mono text-[10px] font-bold uppercase">
                  No Shipping
                </div>

                <div className="flex items-center gap-2 bg-[hsl(var(--background))] px-4 py-3 paper-border font-mono text-[10px] font-bold uppercase">
                  Digital Files
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className="relative flex min-h-[320px] items-center justify-center">
              <div className="absolute h-64 w-64 rotate-6 bg-[hsl(var(--mustard))] paper-border" />

              <div className="relative w-full max-w-sm -rotate-2 bg-[hsl(var(--primary))] p-8 paper-border shadow-paper">
                <FiDownload
                  size={55}
                  className="text-[hsl(var(--paper))]"
                />

                <p className="mt-8 font-mono text-xs font-bold uppercase tracking-[0.25em] text-[hsl(var(--paper))]/70">
                  Beyond Waste
                </p>

                <h2
                  className="mt-3 text-4xl font-black text-[hsl(var(--paper))]"
                  style={{ fontFamily: "Fraunces, serif" }}
                >
                  Digital
                  <br />
                  Products
                </h2>

                <div className="mt-8 border-t border-white/30 pt-4 font-mono text-[10px] uppercase tracking-wider text-white/70">
                  Learn • Create • Download
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================== */}
      {/* PRODUCTS */}
      {/* ===================================================== */}

      <div className="container mx-auto max-w-7xl px-4 py-16">
        {/* Heading */}
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
              Explore the collection
            </p>

            <h2
              className="mt-2 text-4xl font-black text-[hsl(var(--ink))]"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Digital Products
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              {filteredProducts.length} digital product
              {filteredProducts.length !== 1 ? "s" : ""} available
            </p>
          </div>

          <Link
            to="/shop"
            className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[hsl(var(--primary))] hover:underline"
          >
            Browse All Products
            <FiArrowRight />
          </Link>
        </div>

        {/* =================================================== */}
        {/* FILTERS */}
        {/* =================================================== */}

        <div className="mb-10 grid gap-4 md:grid-cols-[1fr_auto]">
          {/* Search */}
          <div className="relative">
            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              size={18}
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search digital products..."
              className="w-full bg-[hsl(var(--paper))] py-4 pl-12 pr-4 paper-border font-mono text-xs text-[hsl(var(--ink))] shadow-paper-sm outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]"
            />
          </div>

          {/* Category */}
          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value)
            }
            className="bg-[hsl(var(--paper))] px-5 py-4 paper-border font-mono text-xs font-bold uppercase text-[hsl(var(--ink))] shadow-paper-sm outline-none"
          >
            <option value="">All Categories</option>

            {categories.map((category) => (
              <option
                key={category._id}
                value={category._id}
              >
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* =================================================== */}
        {/* LOADING */}
        {/* =================================================== */}

        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden bg-[hsl(var(--paper))] paper-border shadow-paper"
              >
                <div className="aspect-square animate-pulse bg-gray-200" />

                <div className="space-y-3 p-5">
                  <div className="h-3 w-20 animate-pulse bg-gray-200" />
                  <div className="h-5 w-3/4 animate-pulse bg-gray-200" />
                  <div className="h-3 w-full animate-pulse bg-gray-200" />
                  <div className="h-8 w-24 animate-pulse bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          /* =================================================== */
          /* EMPTY */
          /* =================================================== */

          <div className="bg-[hsl(var(--paper))] p-14 text-center paper-border shadow-paper">
            <FiDownload
              size={50}
              className="mx-auto text-[hsl(var(--primary))]"
            />

            <h3
              className="mt-5 text-3xl font-black text-[hsl(var(--ink))]"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              No Digital Products Found
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm text-gray-600">
              Try changing your search or category filter.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("");
              }}
              className="mt-7 bg-[hsl(var(--primary))] px-6 py-3 font-mono text-xs font-bold uppercase text-white paper-border shadow-paper-sm hover:opacity-90"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          /* =================================================== */
          /* GRID */
          /* =================================================== */

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const price =
                product.discountPrice > 0
                  ? product.discountPrice
                  : product.price;

              const hasDiscount =
                product.discountPrice > 0 &&
                product.discountPrice < product.price;

              const fileType =
                product.digitalProduct?.fileType || "FILE";

              const fileSize = formatFileSize(
                product.digitalProduct?.fileSize
              );

              const categoryName =
                typeof product.category === "object"
                  ? product.category?.name
                  : "";

              return (
                <article
                  key={product._id}
                  className="group overflow-hidden bg-[hsl(var(--paper))] paper-border shadow-paper transition duration-300 hover:-translate-y-1"
                >
                  {/* Image */}
                  <Link
                    to={`/product/${product.slug}`}
                    className="relative block aspect-square overflow-hidden bg-[hsl(var(--background))]"
                  >
                    <img
                      src={
                        product.images?.[0]?.url ||
                        "https://placehold.co/600x600?text=Digital+Product"
                      }
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {/* Digital badge */}
                    <div className="absolute left-4 top-4 flex items-center gap-2 bg-[hsl(var(--primary))] px-3 py-2 font-mono text-[10px] font-bold uppercase text-white paper-border shadow-paper-sm">
                      <FiDownload size={13} />
                      Digital
                    </div>

                    {/* Discount */}
                    {hasDiscount && (
                      <div className="absolute right-4 top-4 bg-[hsl(var(--mustard))] px-3 py-2 font-mono text-[10px] font-bold uppercase text-[hsl(var(--ink))] paper-border shadow-paper-sm">
                        Sale
                      </div>
                    )}

                    {/* Download overlay */}
                    <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[hsl(var(--primary))]/95 p-4 transition-transform duration-300 group-hover:translate-y-0">
                      <div className="flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase text-white">
                        <FiDownload />
                        View Digital Product
                      </div>
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-5">
                    {/* Category */}
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[hsl(var(--primary))]">
                        {categoryName || "Digital"}
                      </span>

                      <span className="flex items-center gap-1 bg-[hsl(var(--background))] px-2 py-1 paper-border font-mono text-[9px] font-bold uppercase text-gray-600">
                        {getFileIcon(fileType)}
                        {fileType}
                      </span>
                    </div>

                    {/* Name */}
                    <Link
                      to={`/product/${product.slug}`}
                      className="block"
                    >
                      <h3
                        className="line-clamp-2 text-xl font-black text-[hsl(var(--ink))] transition group-hover:text-[hsl(var(--primary))]"
                        style={{ fontFamily: "Fraunces, serif" }}
                      >
                        {product.name}
                      </h3>
                    </Link>

                    {/* Description */}
                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-600">
                      {product.shortDescription ||
                        product.description ||
                        "Digital product available for download."}
                    </p>

                    {/* File info */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="flex items-center gap-1 font-mono text-[9px] uppercase text-gray-500">
                        <FiDownload size={11} />
                        Instant Access
                      </span>

                      {fileSize && (
                        <span className="font-mono text-[9px] uppercase text-gray-500">
                          • {fileSize}
                        </span>
                      )}
                    </div>

                    {/* Price */}
                    <div className="mt-5 flex items-end justify-between gap-3">
                      <div>
                        {hasDiscount && (
                          <span className="mr-2 font-mono text-xs text-gray-400 line-through">
                            ₹
                            {product.price.toLocaleString(
                              "en-IN"
                            )}
                          </span>
                        )}

                        <span className="text-xl font-black text-[hsl(var(--primary))]">
                          ₹
                          {price.toLocaleString("en-IN")}
                        </span>
                      </div>

                      <Link
                        to={`/product/${product.slug}`}
                        className="flex h-10 w-10 items-center justify-center bg-[hsl(var(--primary))] text-white paper-border shadow-paper-sm transition hover:opacity-90"
                        aria-label={`View ${product.name}`}
                      >
                        <FiArrowRight size={17} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default DigitalProducts;