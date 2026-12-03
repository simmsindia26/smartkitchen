import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiAlertCircle, FiSun } from "react-icons/fi";

import ProductService from "../services/product.services";

import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import ProductDescription from "../components/product/ProductDescription";
import ProductReviewForm from "../components/product/ProductReviewForm";
import ProductReviews from "../components/product/ProductReviews";
import RelatedProducts from "../components/product/RelatedProducts";

const Product = () => {
  const { slug } = useParams<{ slug: string }>();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchProduct();
    } else {
      setProduct(null);
      setLoading(false);
    }
  }, [slug]);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const res = await ProductService.getProduct(slug!);

      setProduct(res.data.data);
    } catch (error) {
      console.error("Failed to load product:", error);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  };

  /* --------------------------------
     Loading State
  -------------------------------- */

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0C0D0E]">
        <div className="container mx-auto px-4 pb-20 pt-28 md:pt-36">
          <div className="mx-auto max-w-md text-center">
            {/* Icon */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
              <FiSun
                size={28}
                className="animate-pulse"
              />
            </div>

            {/* Loading Text */}
            <h1 className="mt-6 font-display text-2xl font-bold text-white">
              Preparing Your Product
            </h1>

            <p className="mt-2 text-sm text-[#9CA3AF]">
              Please wait while we gather the product details for you.
            </p>

            {/* Loading Indicator */}
            <div className="mx-auto mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-[#E8E7DC]">
              <div className="h-full w-1/2 animate-pulse rounded-full bg-[#E59819]" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  /* --------------------------------
     Product Not Found
  -------------------------------- */

  if (!product) {
    return (
      <main className="min-h-screen bg-[#0C0D0E]">
        <div className="container mx-auto px-4 pb-20 pt-28 md:pt-36">
          <div className="mx-auto max-w-lg rounded-2xl border border-white/10 bg-[#131418]/85 text-white px-6 py-12 text-center">
            {/* Icon */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF3C9] text-[#C6A548]">
              <FiAlertCircle size={28} />
            </div>

            <h1 className="mt-6 font-display text-2xl font-bold text-white">
              Product Not Found
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#9CA3AF]">
              We couldn't find the product you're looking for. It may have
              been removed, moved, or is currently unavailable.
            </p>

            <div className="mx-auto mt-6 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#E4E2D5]" />

              <FiSun
                size={16}
                className="text-[#C6A548]"
              />

              <span className="h-px w-10 bg-[#E4E2D5]" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  /* --------------------------------
     Product Page
  -------------------------------- */

  return (
    <main className="min-h-screen bg-[#0C0D0E]">
      <section className="container mx-auto px-4 pb-16 pt-24 md:pb-20 md:pt-32">

        {/* =========================================
            TOP PRODUCT SECTION
        ========================================= */}

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Product Gallery */}
          <ProductGallery
            images={product.images || []}
          />

          {/* Product Information */}
          <ProductInfo
            product={product}
          />
        </div>

        {/* =========================================
            PRODUCT DESCRIPTION
        ========================================= */}

        <ProductDescription
          description={product.description || ""}
          productType={product.productType || "PHYSICAL"}
        />

        {/* =========================================
            CUSTOMER REVIEWS
        ========================================= */}

        <ProductReviews
          productId={product._id}
        />

        {/* =========================================
            WRITE A REVIEW
        ========================================= */}

        <ProductReviewForm
          productId={product._id}
        />

        {/* =========================================
            RELATED PRODUCTS
        ========================================= */}

        <RelatedProducts
          category={
            product.category?._id ||
            product.category ||
            ""
          }
        />
      </section>
    </main>
  );
};

export default Product;
