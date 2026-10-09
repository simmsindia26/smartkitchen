import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCalendar,
  FiSun,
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

      setFestivals(
        res.data.data?.festivals || res.data.data || []
      );
    } catch (error) {
      console.error("Failed to fetch festivals:", error);
      setFestivals([]);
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
      month: "short",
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
                Discovering Collections
              </h2>

              <p className="mt-2 text-sm text-[#737A70]">
                Loading our seasonal festival collections...
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#FFFDF5] px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl">
        {/* =========================================
            HEADER
        ========================================= */}
        <div className="mb-10 border-b border-[#E4E2D5] pb-7">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6C7E32]">
            <FiSun size={14} />
            <span>Celebrate Naturally</span>
          </div>

          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-[#294536] sm:text-5xl">
                Festival Collections
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#737A70] sm:text-base">
                Explore thoughtfully curated collections inspired by
                seasonal celebrations, natural living, and meaningful
                moments.
              </p>
            </div>

            {festivals.length > 0 && (
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F5F8EA] px-4 py-2 text-xs font-medium text-[#5D694E]">
                <FiShoppingBag size={13} />
                {festivals.length}{" "}
                {festivals.length === 1
                  ? "collection"
                  : "collections"}
              </div>
            )}
          </div>
        </div>

        {/* =========================================
            EMPTY STATE
        ========================================= */}
        {festivals.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D8DACB] bg-white p-12 text-center sm:p-20">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F8EA]">
              <FiSun
                size={27}
                className="text-[#6C7E32]"
              />
            </div>

            <h2 className="mt-6 font-display text-2xl font-semibold text-[#294536] sm:text-3xl">
              No Festival Collections
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#737A70]">
              There are no seasonal collections available right now.
              Check back soon for upcoming celebrations and special
              releases.
            </p>

            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#294536] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#20392B]"
            >
              Explore Shop
              <FiArrowRight size={16} />
            </Link>
          </div>
        ) : (
          /* =========================================
             FESTIVAL COLLECTIONS
          ========================================= */
          <div className="space-y-7">
            {festivals.map((festival, index) => (
              <article
                key={festival._id}
                className="group overflow-hidden rounded-2xl border border-[#E4E2D5] bg-white transition hover:border-[#CBD4B4]"
              >
                <div
                  className={`grid lg:grid-cols-2 ${
                    index % 2 !== 0 ? "lg:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  {/* =====================================
                      IMAGE
                  ===================================== */}
                  <div className="relative min-h-[300px] overflow-hidden bg-[#F5F8EA] sm:min-h-[380px] lg:min-h-[440px]">
                    {festival.banner?.url ? (
                      <img
                        src={festival.banner.url}
                        alt={festival.name}
                        className="h-full min-h-[300px] w-full object-cover transition duration-700 group-hover:scale-[1.03] sm:min-h-[380px] lg:min-h-[440px]"
                      />
                    ) : (
                      <div className="flex h-full min-h-[300px] items-center justify-center sm:min-h-[380px] lg:min-h-[440px]">
                        <FiSun
                          size={48}
                          className="text-[#6C7E32]"
                        />
                      </div>
                    )}

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#294536]/35 via-transparent to-transparent" />

                    {/* Collection badge */}
                    <div className="absolute left-5 top-5 sm:left-6 sm:top-6">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/90 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#294536] backdrop-blur-sm">
                        <FiSun size={12} />
                        Seasonal Collection
                      </span>
                    </div>
                  </div>

                  {/* =====================================
                      CONTENT
                  ===================================== */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6C7E32]">
                        WellDigit Festival Edit
                      </p>

                      <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#294536] sm:text-4xl">
                        {festival.name}
                      </h2>

                      <p className="mt-5 text-sm leading-7 text-[#737A70] sm:text-base">
                        {festival.description}
                      </p>
                    </div>

                    <div className="mt-8">
                      {/* Dates */}
                      <div className="grid gap-3 border-t border-[#E8E7DC] pt-6 sm:grid-cols-2">
                        <div className="rounded-xl bg-[#F5F8EA] p-4">
                          <div className="flex items-center gap-2 text-[#6C7E32]">
                            <FiCalendar size={15} />

                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em]">
                              Starts
                            </span>
                          </div>

                          <p className="mt-2 text-sm font-medium text-[#294536]">
                            {formatDate(festival.startDate)}
                          </p>
                        </div>

                        <div className="rounded-xl bg-[#FBF6DF] p-4">
                          <div className="flex items-center gap-2 text-[#A58A2C]">
                            <FiCalendar size={15} />

                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em]">
                              Ends
                            </span>
                          </div>

                          <p className="mt-2 text-sm font-medium text-[#294536]">
                            {formatDate(festival.endDate)}
                          </p>
                        </div>
                      </div>

                      {/* CTA */}
                      <Link
                        to={`/festivals/${festival.slug}`}
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#294536] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#20392B] sm:w-auto"
                      >
                        Explore Collection
                        <FiArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* =========================================
            BOTTOM ACCENT
        ========================================= */}
        {festivals.length > 0 && (
          <div className="mt-14 flex items-center justify-center gap-3 text-[#6C7E32]">
            <div className="h-px w-16 bg-[#DDE3C8]" />
            <FiSun size={15} />
            <div className="h-px w-16 bg-[#DDE3C8]" />
          </div>
        )}
      </div>
    </section>
  );
};

export default Festivals;
