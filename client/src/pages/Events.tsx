import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiMapPin, FiArrowRight, FiUser } from "react-icons/fi";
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
      <div className="container mx-auto px-4 py-20 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.6]">
        Loading Events...
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12 sm:py-16 text-[hsl(var(--ink))]">
      {/* Page Header */}
      <div className="mb-12 border-b border-[hsl(var(--ink))/0.15] pb-6">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--primary))]">
          Join Us
        </p>

        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[hsl(var(--ink))]">
          Upcoming Events
        </h1>
      </div>

      {events.length === 0 ? (
        <div className="p-12 sm:p-20 bg-[hsl(var(--paper))] paper-border shadow-paper text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[hsl(var(--ink))]">
            No Events Available
          </h2>
          <p className="mt-2 font-mono text-xs text-[hsl(var(--ink))/0.6] uppercase tracking-wider">
            Check back later for upcoming workshops and exhibitions.
          </p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <div
              key={event._id}
              className="flex flex-col justify-between bg-[hsl(var(--paper))] paper-border shadow-paper overflow-hidden transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                {/* Image Frame with Status Badge */}
                <div className="relative border-b border-[hsl(var(--ink))] bg-[hsl(var(--clay))]">
                  <img
                    src={event.banner?.url}
                    alt={event.title}
                    className="h-56 w-full object-cover"
                  />
                  {event.status && (
                    <span
                      className={`absolute top-3 right-3 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 paper-border ${
                        event.status === "UPCOMING"
                          ? "bg-[hsl(var(--primary))] text-[hsl(var(--paper))]"
                          : "bg-[hsl(var(--clay))] text-[hsl(var(--ink))]"
                      }`}
                    >
                      {event.status}
                    </span>
                  )}
                </div>

                {/* Content Area */}
                <div className="p-6">
                  <h2 className="font-display text-2xl font-bold leading-tight text-[hsl(var(--ink))]">
                    {event.title}
                  </h2>

                  {/* HTML Content Preview */}
                  <div
                    className="prose prose-sm max-w-none mt-3 line-clamp-3 font-sans text-xs text-[hsl(var(--ink))/0.8] leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: event.description,
                    }}
                  />

                  {/* Event Metadata */}
                  <div className="mt-6 space-y-2.5 pt-4 border-t border-[hsl(var(--ink))/0.15] font-mono text-xs text-[hsl(var(--ink))/0.7]">
                    <div className="flex items-center gap-2.5">
                      <FiCalendar className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
                      <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <FiMapPin className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
                      <span className="truncate">{event.location}</span>
                    </div>

                    {event.organizer && (
                      <div className="flex items-center gap-2.5">
                        <FiUser className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
                        <span className="truncate">{event.organizer}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Link
                  to={`/events/${event.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider paper-border shadow-paper hover:bg-[hsl(var(--accent))] transition-all active:translate-x-0.5 active:translate-y-0.5"
                >
                  View Details
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Events;