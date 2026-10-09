import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCalendar,
  FiMapPin,
  FiArrowRight,
  FiUser,
  FiSun,
} from "react-icons/fi";
import api from "../services/api";

interface Event {
  _id: string;
  title: string;
  slug: string;
  banner: {
    url: string;
  };
  description: string;
  date: string;
  location: string;
  organizer: string;
  status: "UPCOMING" | "COMPLETED";
  featured: boolean;
}

const Events = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await api.get("/events");
      setEvents(res.data.data.events || res.data.data);
    } catch {
      // Optional error handling
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="min-h-[60vh] bg-[#FFFDF5] px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <div className="h-4 w-28 animate-pulse rounded bg-[#E8E7DC]" />
            <div className="mt-4 h-12 w-72 animate-pulse rounded bg-[#E8E7DC]" />
          </div>

          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-[#E8E7DC] bg-white"
              >
                <div className="h-56 animate-pulse bg-[#F5F8EA]" />

                <div className="space-y-4 p-6">
                  <div className="h-7 w-4/5 animate-pulse rounded bg-[#E8E7DC]" />
                  <div className="h-4 w-full animate-pulse rounded bg-[#F5F8EA]" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-[#F5F8EA]" />
                  <div className="h-10 w-full animate-pulse rounded-xl bg-[#F5F8EA]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#FFFDF5] px-4 py-12 text-[#294536] sm:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E4E2D5] bg-[#F5F8EA] px-4 py-1.5 text-xs font-semibold text-[#6C7E32]">
            <FiSun className="h-3.5 w-3.5" />
            Learn · Connect · Experience
          </div>

          <h1
            className="text-4xl font-semibold tracking-tight text-[#294536] sm:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Events & Experiences
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#737A70] sm:text-lg">
            Discover workshops, wellness experiences, community gatherings,
            and events designed to bring people together around conscious and
            meaningful living.
          </p>
        </div>

        {/* Decorative Divider */}
        <div className="mx-auto mt-8 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-[#E4E2D5]" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#C6A548]" />
          <div className="h-px w-12 bg-[#E4E2D5]" />
        </div>

        {/* Empty State */}
        {events.length === 0 ? (
          <div className="mx-auto mt-14 max-w-xl rounded-2xl border border-[#E4E2D5] bg-white p-12 text-center shadow-sm sm:p-16">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F5F8EA] text-[#6C7E32]">
              <FiCalendar className="h-7 w-7" />
            </div>

            <h2
              className="mt-6 text-2xl font-semibold text-[#294536] sm:text-3xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              No Events Available
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#737A70]">
              There are no upcoming events at the moment. Check back soon for
              new workshops, wellness experiences, and community gatherings.
            </p>

            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#294536] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#20382B]"
            >
              Explore WellDigit
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <>
            {/* Results Header */}
            <div className="mb-7 mt-14 flex items-center justify-between border-b border-[#E8E7DC] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6C7E32]">
                  What's Happening
                </p>

                <h2
                  className="mt-1 text-2xl font-semibold text-[#294536]"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Upcoming & Recent Events
                </h2>
              </div>

              <span className="hidden rounded-full bg-[#F5F8EA] px-3 py-1.5 text-xs font-semibold text-[#6C7E32] sm:block">
                {events.length} {events.length === 1 ? "Event" : "Events"}
              </span>
            </div>

            {/* Events Grid */}
            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {events.map((event) => (
                <article
                  key={event._id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E2D5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A548]/60 hover:shadow-lg hover:shadow-[#294536]/5"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden bg-[#F5F8EA]">
                    <img
                      src={event.banner?.url}
                      alt={event.title}
                      className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    {/* Image Overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#294536]/25 via-transparent to-transparent" />

                    {/* Status */}
                    {event.status && (
                      <span
                        className={`absolute right-4 top-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider shadow-sm ${
                          event.status === "UPCOMING"
                            ? "bg-[#294536] text-white"
                            : "bg-white/95 text-[#737A70]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            event.status === "UPCOMING"
                              ? "bg-[#C6A548]"
                              : "bg-[#858B7E]"
                          }`}
                        />

                        {event.status}
                      </span>
                    )}

                    {/* Featured */}
                    {event.featured && (
                      <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-semibold text-[#294536] shadow-sm">
                        <FiSun className="h-3 w-3 text-[#C6A548]" />
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <h2
                      className="line-clamp-2 text-2xl font-semibold leading-tight text-[#294536]"
                      style={{ fontFamily: "Playfair Display, serif" }}
                    >
                      {event.title}
                    </h2>

                    {/* Description Preview */}
                    <div
                      className="prose prose-sm mt-3 line-clamp-3 max-w-none text-sm leading-relaxed text-[#737A70]"
                      dangerouslySetInnerHTML={{
                        __html: event.description,
                      }}
                    />

                    {/* Metadata */}
                    <div className="mt-6 space-y-3 border-t border-[#E8E7DC] pt-5">
                      {/* Date */}
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F8EA] text-[#6C7E32]">
                          <FiCalendar className="h-4 w-4" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#858B7E]">
                            Date
                          </p>

                          <p className="truncate text-xs font-medium text-[#294536]">
                            {new Date(event.date).toLocaleDateString(
                              undefined,
                              {
                                weekday: "short",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              }
                            )}
                          </p>
                        </div>
                      </div>

                      {/* Location */}
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F8EA] text-[#6C7E32]">
                          <FiMapPin className="h-4 w-4" />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#858B7E]">
                            Location
                          </p>

                          <p
                            className="truncate text-xs font-medium text-[#294536]"
                            title={event.location}
                          >
                            {event.location}
                          </p>
                        </div>
                      </div>

                      {/* Organizer */}
                      {event.organizer && (
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F8EA] text-[#6C7E32]">
                            <FiUser className="h-4 w-4" />
                          </div>

                          <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#858B7E]">
                              Organizer
                            </p>

                            <p
                              className="truncate text-xs font-medium text-[#294536]"
                              title={event.organizer}
                            >
                              {event.organizer}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* CTA */}
                    <Link
                      to={`/events/${event.slug}`}
                      className="group/button mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#294536] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#20382B]"
                    >
                      View Event Details
                      <FiArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {/* Bottom Brand Message */}
        {events.length > 0 && (
          <div className="mt-14 rounded-2xl border border-[#E4E2D5] bg-[#F5F8EA] px-6 py-6 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#C6A548]">
              <FiSun className="h-5 w-5" />
            </div>

            <p className="mt-3 text-sm font-semibold text-[#294536]">
              Experiences that bring wellness to life
            </p>

            <p className="mx-auto mt-1 max-w-xl text-xs leading-relaxed text-[#858B7E]">
              Stay connected with WellDigit for upcoming wellness experiences,
              community events, workshops, and mindful living initiatives.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;