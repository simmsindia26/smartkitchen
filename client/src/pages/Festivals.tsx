import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCalendar,
  FiArrowRight,
  FiStar,
  FiShoppingBag,
} from "react-icons/fi";
import api from "../services/api";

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

const Festivals = () => {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFestivals();
  }, []);

  const fetchFestivals = async () => {
    try {
      const res = await api.get("/festivals");
      const data = res.data?.data;
      if (Array.isArray(data)) {
        setFestivals(data);
      } else if (Array.isArray(data?.festivals)) {
        setFestivals(data.festivals);
      } else if (Array.isArray(res.data?.festivals)) {
        setFestivals(res.data.festivals);
      } else {
        setFestivals([]);
      }
    } catch (err) {
      console.warn("Error fetching festivals:", err);
      setFestivals([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: string) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0C0D0E] px-4 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-[#E59819]" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
            Loading Festivals...
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#0C0D0E] text-white">
      <div className="relative overflow-hidden border-b border-white/[0.08] bg-[#0E0F13] py-14 sm:py-20 text-center">
        <div className="container relative z-10 mx-auto max-w-4xl px-4">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E59819]">
            <FiStar size={13} />
            Seasonal Celebrations
          </div>

          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl text-white">
            Festival <span className="text-gold-pure">Collections</span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-xs sm:text-sm font-light leading-relaxed text-[#9CA3AF]">
            Celebrate special occasions with our handcrafted collections and sustainable offerings.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {!Array.isArray(festivals) || festivals.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#14151B] p-12 text-center">
            <FiShoppingBag className="mx-auto h-10 w-10 text-[#E59819]" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">
              No Active Festivals
            </h3>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Check back soon for our upcoming festival collections.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {festivals.map((fest) => (
              <article
                key={fest._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131418]/90 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#E59819]/50"
              >
                <div className="relative h-48 w-full overflow-hidden bg-black/40">
                  <img
                    src={fest.banner?.url || "/placeholder-festival.jpg"}
                    alt={fest.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131418] via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-bold text-white group-hover:text-[#E59819] transition-colors">
                    {fest.name}
                  </h3>

                  <p className="mt-2 text-xs text-[#9CA3AF] line-clamp-2">
                    {fest.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-[11px] text-[#E59819] border-t border-white/[0.06] pt-3">
                    <span className="flex items-center gap-1">
                      <FiCalendar size={12} /> {formatDate(fest.startDate)}
                    </span>
                    <span>to {formatDate(fest.endDate)}</span>
                  </div>

                  <div className="mt-4 pt-1">
                    <Link
                      to={`/festivals/${fest.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E59819] py-2.5 text-xs font-bold uppercase tracking-wider text-black shadow-md shadow-[#E59819]/25 transition hover:bg-[#F5A623]"
                    >
                      <span>Explore Collection</span>
                      <FiArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Festivals;
