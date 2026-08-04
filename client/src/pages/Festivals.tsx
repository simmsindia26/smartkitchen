import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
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

      setFestivals(res.data.data.festivals || res.data.data);
    } catch {
      // Optional error handling
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.6]">
        Loading Festivals...
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12 sm:py-16 text-[hsl(var(--ink))]">
      {/* Header Section */}
      <div className="mb-12 border-b border-[hsl(var(--ink))/0.15] pb-6">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--primary))]">
          Celebrate Sustainably
        </p>

        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[hsl(var(--ink))]">
          Festival Collections
        </h1>
      </div>

      {festivals.length === 0 ? (
        <div className="p-12 sm:p-20 bg-[hsl(var(--paper))] paper-border shadow-paper text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[hsl(var(--ink))]">
            No Festival Collections
          </h2>
          <p className="mt-2 font-mono text-xs text-[hsl(var(--ink))/0.6] uppercase tracking-wider">
            Check back soon for upcoming seasonal releases.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {festivals.map((festival) => (
            <div
              key={festival._id}
              className="grid gap-0 bg-[hsl(var(--paper))] paper-border shadow-paper lg:grid-cols-2 overflow-hidden"
            >
              {/* Image Container with Paper Border Frame */}
              <div className="relative border-b lg:border-b-0 lg:border-r border-[hsl(var(--ink))] bg-[hsl(var(--clay))]">
                <img
                  src={festival.banner?.url}
                  alt={festival.name}
                  className="h-[320px] lg:h-full w-full object-cover"
                />
              </div>

              {/* Content Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-10">
                <div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[hsl(var(--ink))]">
                    {festival.name}
                  </h2>

                  <p className="mt-4 font-sans text-sm sm:text-base leading-relaxed text-[hsl(var(--ink))/0.8]">
                    {festival.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[hsl(var(--ink))/0.15]">
                  {/* Date Details */}
                  <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[hsl(var(--ink))/0.7]">
                    <div className="flex items-center gap-2">
                      <FiCalendar className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
                      <span>
                        <strong className="uppercase font-bold text-[hsl(var(--ink))]">Starts:</strong>{" "}
                        {new Date(festival.startDate).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <FiCalendar className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
                      <span>
                        <strong className="uppercase font-bold text-[hsl(var(--ink))]">Ends:</strong>{" "}
                        {new Date(festival.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="mt-8">
                    <Link
                      to={`/festivals/${festival.slug}`}
                      className="inline-flex items-center gap-3 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-wider paper-border shadow-paper hover:bg-[hsl(var(--accent))] transition-all active:translate-x-0.5 active:translate-y-0.5"
                    >
                      Explore Collection
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Festivals;