import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  User,
  Pencil,
  Star,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";


interface Event {

  _id: string;

  title: string;

  slug: string;

  banner: {
    url: string;
    public_id: string;
  };

  gallery: {
    url: string;
    public_id: string;
  }[];

  description: string;

  date: string;

  location: string;

  organizer: string;

  featured: boolean;

  status: "UPCOMING" | "COMPLETED";

}
const EventDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [event, setEvent] =
    useState<Event | null>(null);

  useEffect(() => {
    loadEvent();
  }, []);

  const loadEvent = async () => {
    try {
      const res = await api.get(`/events/details/${id}`);

      setEvent(res.data.data);
    } catch {
      toast.error("Unable to load event.");

      navigate("/events");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"/>

      </div>
    );
  }

  if (!event) return null;
    return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">

          <button
            onClick={() => navigate("/events")}
            className="rounded-xl border p-3 hover:bg-slate-100"
          >
            <ArrowLeft size={20} />
          </button>

          <div>

            <h1 className="text-4xl font-bold">
              {event.title}
            </h1>

            <p className="mt-2 text-slate-500">
              Event Details
            </p>

          </div>

        </div>

        <button
          onClick={() =>
            navigate(`/events/edit/${event._id}`)
          }
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
        >
          <Pencil size={18} />
          Edit Event
        </button>

      </div>

      {/* Banner */}

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

<img
  src={
    event.banner?.url ||
    "https://placehold.co/1200x500"
  }
  className="h-80 w-full object-cover"
/>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {/* Left */}

        <div className="space-y-8 lg:col-span-2">

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-2xl font-semibold">
              Event Information
            </h2>

          <div className="grid gap-6 md:grid-cols-2">

  <div>

    <p className="mb-2 text-sm text-slate-500">
      Event Name
    </p>

    <h4 className="text-lg font-semibold">
      {event.title}
    </h4>

  </div>

  <div>

    <p className="mb-2 text-sm text-slate-500">
      Slug
    </p>

    <h4>{event.slug}</h4>

  </div>

  <div>

    <p className="mb-2 text-sm text-slate-500">
      Organizer
    </p>

    <h4 className="flex items-center gap-2">

      <User size={18} />

      {event.organizer}

    </h4>

  </div>

  <div>

    <p className="mb-2 text-sm text-slate-500">
      Event Date
    </p>

    <h4 className="flex items-center gap-2">

      <Calendar size={18} />

      {new Date(
        event.date
      ).toLocaleDateString()}

    </h4>

  </div>

  <div className="md:col-span-2">

    <p className="mb-2 text-sm text-slate-500">
      Location
    </p>

    <h4 className="flex items-center gap-2">

      <MapPin size={18} />

      {event.location}

    </h4>

  </div>

</div>

          

              </div>

              <div>

                <p className="mb-2 text-sm text-slate-500">
                  Event Date
                </p>

                <h4 className="flex items-center gap-2">

                  <Calendar size={18} />

                  {new Date(
                    event.date
                  ).toLocaleDateString()}

                </h4>

              </div>

              <div>

              </div>

            </div>

          </div>

          {/* Description */}

         <div className="rounded-3xl bg-white p-8 shadow-sm">

  <h2 className="mb-6 text-2xl font-semibold">
    Description
  </h2>

  <div
    className="prose max-w-none"
    dangerouslySetInnerHTML={{
      __html: event.description,
    }}
  />

</div>

        {/* Right */}

        <div className="space-y-8">
                      {/* Status */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-xl font-semibold">
              Event Status
            </h2>

            <div className="space-y-5">

              <div className="flex items-center justify-between">

                <span className="text-slate-500">
                  Status
                </span>

                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
event.status === "UPCOMING"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {event.status}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span className="flex items-center gap-2 text-slate-500">

                  <Star size={18} />

                  Featured

                </span>

                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    event.featured
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {event.featured ? "YES" : "NO"}
                </span>

              </div>

            </div>

          </div>

      </div>

    </div>
  );
};

export default EventDetails;