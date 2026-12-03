import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiCalendar,
  FiMapPin,
  FiArrowLeft,
  
} from "react-icons/fi";
import api from "../services/api";

interface EventItem {
  _id: string;
  title: string;
  slug: string;
  description: string;
  date: string;
  location: string;
  banner?: {
    url: string;
  };
  featured?: boolean;
}

const Event = () => {
  const { slug } = useParams<{ slug: string }>();
  const [event, setEvent] = useState<EventItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) fetchEvent();
  }, [slug]);

  const fetchEvent = async () => {
    try {
      const res = await api.get(`/events/${slug}`);
      setEvent(res.data?.data || null);
    } catch (err) {
      console.warn("Error loading event:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: string) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0C0D0E] px-4 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-[#E59819]" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
            Loading Event...
          </p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-[#0C0D0E] px-4 py-20 text-white">
        <div className="mx-auto max-w-md text-center">
          <h2 className="font-display text-2xl font-bold text-white">
            Event Not Found
          </h2>
          <p className="mt-2 text-xs text-[#9CA3AF]">
            The event you are looking for does not exist or has concluded.
          </p>
          <Link
            to="/events"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E59819] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black"
          >
            <FiArrowLeft size={14} /> Back to Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0C0D0E] text-white">
      <div className="container mx-auto max-w-4xl px-4 py-10 sm:py-16">
        <Link
          to="/events"
          className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E59819] hover:underline"
        >
          <FiArrowLeft size={14} /> All Events
        </Link>

        {event.banner?.url && (
          <div className="overflow-hidden rounded-3xl border border-white/10 mb-8">
            <img
              src={event.banner.url}
              alt={event.title}
              className="h-64 sm:h-80 md:h-96 w-full object-cover"
            />
          </div>
        )}

        <div className="rounded-3xl border border-white/[0.08] bg-[#131418]/90 p-6 sm:p-10 backdrop-blur-xl">
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            {event.title}
          </h1>

          <div className="mt-4 flex flex-wrap gap-4 border-b border-white/[0.08] pb-6 text-xs text-[#9CA3AF]">
            <div className="flex items-center gap-2">
              <FiCalendar size={14} className="text-[#E59819]" />
              <span>{formatDate(event.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <FiMapPin size={14} className="text-[#E59819]" />
              <span>{event.location}</span>
            </div>
          </div>

          <div
            className="prose prose-invert mt-6 max-w-none text-xs sm:text-sm leading-relaxed text-gray-300"
            dangerouslySetInnerHTML={{ __html: event.description }}
          />
        </div>
      </div>
    </div>
  );
};

export default Event;
