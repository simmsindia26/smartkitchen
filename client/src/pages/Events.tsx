import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCalendar,
  FiMapPin,
  FiArrowRight,
  FiStar,
  } from "react-icons/fi";
import api from "../services/api";

interface EventItem {
  _id: string;
  title: string;
  slug: string;
  description: string;
  date: string;
  location: string;
  organizer?: string;
  banner?: {
    url: string;
  };
  featured?: boolean;
}

const Events = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await api.get("/events");
      const data = res.data?.data;
      if (Array.isArray(data)) {
        setEvents(data);
      } else if (Array.isArray(data?.events)) {
        setEvents(data.events);
      } else if (Array.isArray(res.data?.events)) {
        setEvents(res.data.events);
      } else {
        setEvents([]);
      }
    } catch (err) {
      console.warn("Error fetching events:", err);
      setEvents([]);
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
            Loading Events...
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#0C0D0E] text-white">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-white/[0.08] bg-[#0E0F13] py-14 sm:py-20 text-center">
        <div className="container relative z-10 mx-auto max-w-4xl px-4">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E59819]">
            <FiStar size={13} />
            Community & Experiences
          </div>

          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl text-white">
            Upcoming <span className="text-gold-pure">Events</span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-xs sm:text-sm font-light leading-relaxed text-[#9CA3AF]">
            Join us for culinary workshops, cooking masterclasses, smart appliance demos, and community experiences.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {!Array.isArray(events) || events.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#14151B] p-12 text-center">
            <FiCalendar className="mx-auto h-10 w-10 text-[#E59819]" />
            <h3 className="mt-4 font-display text-lg font-bold text-white">
              No Upcoming Events
            </h3>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Stay tuned for our upcoming culinary workshops, cooking masterclasses, and kitchen demonstrations.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((evt) => (
              <article
                key={evt._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131418]/90 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#E59819]/50"
              >
                <div className="relative h-48 w-full overflow-hidden bg-black/40">
                  <img
                    src={evt.banner?.url || "https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=600&auto=format&fit=crop"}
                    alt={evt.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131418] via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-bold text-white group-hover:text-[#E59819] transition-colors">
                    {evt.title}
                  </h3>

                  <div className="mt-3 space-y-2 text-xs text-[#9CA3AF]">
                    <div className="flex items-center gap-2">
                      <FiCalendar size={13} className="text-[#E59819]" />
                      <span>{formatDate(evt.date)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiMapPin size={13} className="text-[#E59819]" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/[0.06]">
                    <Link
                      to={`/events/${evt.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E59819] py-2.5 text-xs font-bold uppercase tracking-wider text-black shadow-md shadow-[#E59819]/25 transition hover:bg-[#F5A623]"
                    >
                      <span>View Event</span>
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

export default Events;
