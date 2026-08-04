import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiCalendar } from "react-icons/fi";
import api from "../services/api";
import ProductGrid from "../components/product/ProductGrid";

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
    } catch {
      // Optional error handling
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.6]">
        Loading Festival Details...
      </div>
    );
  }

  if (!festival) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-md bg-[hsl(var(--paper))] p-12 paper-border shadow-paper">
          <h2 className="font-display text-3xl font-bold text-[hsl(var(--ink))]">
            Festival Not Found
          </h2>
          <p className="mt-2 font-mono text-xs text-[hsl(var(--ink))/0.6] uppercase tracking-wider">
            The collection you are looking for does not exist or has ended.
          </p>
          <Link
            to="/festivals"
            className="mt-6 inline-flex items-center gap-2 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider paper-border shadow-paper hover:bg-[hsl(var(--accent))] transition-all"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Festivals
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12 sm:py-16 text-[hsl(var(--ink))]">
      {/* Back Link */}
      <Link
        to="/festivals"
        className="mb-8 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--primary))] hover:text-[hsl(var(--accent))] transition-colors"
      >
        <FiArrowLeft className="w-4 h-4" />
        Back to Festivals
      </Link>

      {/* Hero Banner & Details Card */}
      <div className="bg-[hsl(var(--paper))] paper-border shadow-paper overflow-hidden">
        <div className="relative border-b border-[hsl(var(--ink))] bg-[hsl(var(--clay))]">
          <img
            src={festival.banner?.url}
            alt={festival.name}
            className="h-[350px] sm:h-[450px] w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-10">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[hsl(var(--ink))] leading-tight">
            {festival.name}
          </h1>

          <p className="mt-4 max-w-4xl font-sans text-base sm:text-lg leading-relaxed text-[hsl(var(--ink))/0.8]">
            {festival.description}
          </p>

          <div className="mt-8 pt-6 border-t border-[hsl(var(--ink))/0.15] flex flex-wrap gap-8 font-mono text-xs">
            

            
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="mt-16 sm:mt-20">
        <div className="mb-8 border-b border-[hsl(var(--ink))/0.15] pb-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--primary))]">
            Curated Collection
          </p>

          <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[hsl(var(--ink))]">
            Festival Products
          </h2>
        </div>

        {products.length === 0 ? (
          <div className="p-12 sm:p-16 bg-[hsl(var(--paper))] paper-border shadow-paper text-center">
            <h3 className="font-display text-2xl font-bold text-[hsl(var(--ink))]">
              No Products Available
            </h3>

            <p className="mt-2 font-mono text-xs text-[hsl(var(--ink))/0.6] uppercase tracking-wider">
              Items will be added to this collection soon.
            </p>
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </section>
  );
};

export default Festival;