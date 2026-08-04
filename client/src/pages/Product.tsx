import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ProductService from "../services/product.services";

import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import ProductDescription from "../components/product/ProductDescription";
import ProductReviewForm from "../components/product/ProductReviewForm";
import ProductReviews from "../components/product/ProductReviews";
import RelatedProducts from "../components/product/RelatedProducts";

const Product = () => {
  const { slug } = useParams();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  const fetchProduct = async () => {
    try {
      const res = await ProductService.getProduct(slug!);
      setProduct(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 pt-32 pb-20 flex justify-center items-center">
        <p className="font-mono font-bold text-lg uppercase tracking-wider text-[hsl(var(--ink))] animate-pulse">
          Loading Details...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 pt-32 pb-20 text-center">
        <p className="font-mono font-bold text-lg uppercase tracking-wider text-[hsl(var(--ink))]">
          Product not found.
        </p>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 pt-4 pb-12 md:pt-32 md:pb-16 space-y-16">
      {/* Top Product Section: Gallery & Purchase Details */}
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
        <ProductGallery images={product.images} />
        <ProductInfo product={product} />
      </div>

      <ProductDescription description={product.description} />
      <ProductReviews productId={product._id} />
      <ProductReviewForm productId={product._id} />
      <RelatedProducts category={product.category?._id || product.category} />
    </section>
  );
};

export default Product;