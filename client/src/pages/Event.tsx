import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FiCalendar,
  FiMapPin,
  FiUsers,
  FiArrowLeft,
  FiShare2,
  FiCheckCircle,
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

const Event = () => {
  const { slug } = useParams();

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchEvent();
    }
  }, [slug]);

  const fetchEvent = async () => {
    try {
      const res = await api.get(`/events/${slug}`);
      setEvent(res.data.data);
    } catch {
      // Optional error handling
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event?.title,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.6]">
        Loading Event Details...
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-md bg-[hsl(var(--paper))] p-12 paper-border shadow-paper">
          <h2 className="font-display text-3xl font-bold text-[hsl(var(--ink))]">
            Event Not Found
          </h2>
          <p className="mt-2 font-mono text-xs text-[hsl(var(--ink))/0.6] uppercase tracking-wider">
            The event you are looking for does not exist or has been removed.
          </p>
          <Link
            to="/events"
            className="mt-6 inline-flex items-center gap-2 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider paper-border shadow-paper hover:bg-[hsl(var(--accent))] transition-all"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12 sm:py-16 text-[hsl(var(--ink))]">
      {/* Back Link */}
      <Link
        to="/events"
        className="mb-8 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--primary))] hover:text-[hsl(var(--accent))] transition-colors"
      >
        <FiArrowLeft className="w-4 h-4" />
        Back to Events
      </Link>

      {/* Main Container Card */}
      <div className="bg-[hsl(var(--paper))] paper-border shadow-paper overflow-hidden">
        {/* Banner Frame */}
        <div className="relative border-b border-[hsl(var(--ink))] bg-[hsl(var(--clay))]">
          <img
            src={event.banner?.url}
            alt={event.title}
            className="h-[350px] sm:h-[500px] w-full object-cover"
          />
          {event.status && (
            <span
              className={`absolute top-4 right-4 font-mono text-xs font-bold uppercase tracking-wider px-3 py-1.5 paper-border ${
                event.status === "UPCOMING"
                  ? "bg-[hsl(var(--primary))] text-[hsl(var(--paper))]"
                  : "bg-[hsl(var(--clay))] text-[hsl(var(--ink))]"
              }`}
            >
              {event.status}
            </span>
          )}
        </div>

        {/* Header Details */}
        <div className="p-6 sm:p-10 border-b border-[hsl(var(--ink))/0.15]">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight text-[hsl(var(--ink))]">
            {event.title}
          </h1>

          {/* Quick Info Grid Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="bg-[hsl(var(--clay))] p-5 paper-border">
              <FiCalendar className="w-5 h-5 text-[hsl(var(--primary))]" />
              <h4 className="mt-3 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))]">
                Date
              </h4>
              <p className="mt-1 font-sans text-sm font-semibold text-[hsl(var(--ink))/0.8]">
                {new Date(event.date).toLocaleDateString(undefined, {
                  weekday: "short",
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>

            <div className="bg-[hsl(var(--clay))] p-5 paper-border">
              <FiMapPin className="w-5 h-5 text-[hsl(var(--primary))]" />
              <h4 className="mt-3 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))]">
                Location
              </h4>
              <p className="mt-1 font-sans text-sm font-semibold text-[hsl(var(--ink))/0.8] truncate">
                {event.location}
              </p>
            </div>

            <div className="bg-[hsl(var(--clay))] p-5 paper-border">
              <FiUsers className="w-5 h-5 text-[hsl(var(--primary))]" />
              <h4 className="mt-3 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))]">
                Organizer
              </h4>
              <p className="mt-1 font-sans text-sm font-semibold text-[hsl(var(--ink))/0.8] truncate">
                {event.organizer || "Community Team"}
              </p>
            </div>
          </div>
        </div>

        {/* Description & HTML Body */}
        <div className="p-6 sm:p-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[hsl(var(--ink))]">
            About This Event
          </h2>

          <div
            className="prose prose-slate max-w-none mt-6 font-sans text-base leading-relaxed text-[hsl(var(--ink))/0.85] prose-headings:font-display prose-headings:text-[hsl(var(--ink))] prose-a:text-[hsl(var(--primary))]"
            dangerouslySetInnerHTML={{
              __html: event.description,
            }}
          />

          {/* Action Bar */}
          <div className="mt-10 pt-8 border-t border-[hsl(var(--ink))/0.15] flex flex-wrap items-center gap-4">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 bg-[hsl(var(--clay))] text-[hsl(var(--ink))] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider paper-border shadow-paper hover:bg-[hsl(var(--paper))] transition-all active:translate-x-0.5 active:translate-y-0.5"
            >
              {copied ? (
                <>
                  <FiCheckCircle className="w-4 h-4 text-[hsl(var(--primary))]" />
                  Link Copied!
                </>
              ) : (
                <>
                  <FiShare2 className="w-4 h-4" />
                  Share Event
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Event;