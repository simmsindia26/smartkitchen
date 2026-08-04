import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  Calendar,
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

  location: string;

  date: string;

  status: "UPCOMING" | "COMPLETED";

  featured: boolean;
}

const Events = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const res = await api.get("/events");

setEvents(res.data.data || []);
    } catch {
      toast.error("Unable to load events.");
    }
  };

  const deleteEvent = async (id: string) => {
    if (!window.confirm("Delete this event?")) return;

    try {
      await api.delete(`/events/${id}`);

      toast.success("Event deleted.");

      loadEvents();
    } catch {
      toast.error("Unable to delete event.");
    }
  };

  const filtered = events.filter((event) =>
    event.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Events
          </h1>

          <p className="mt-2 text-slate-500">
            Manage all events.
          </p>

        </div>

        <Link
          to="/events/add"
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-white"
        >
          <Plus size={18} />
          Add Event
        </Link>

      </div>

      <div className="mb-6">

        <div className="relative">

          <Search
            className="absolute left-4 top-3.5 text-slate-400"
            size={18}
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search event..."
            className="h-12 w-full rounded-xl border pl-11 pr-4"
          />

        </div>

      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Image
              </th>

              <th className="p-4 text-left">
                Event
              </th>

              <th className="p-4 text-left">
                Date
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filtered.map((event) => (

              <tr
                key={event._id}
                className="border-t"
              >

                <td className="p-4">

                  <img
src={
  event.banner?.url ||
  "https://placehold.co/80x80"
}                    className="h-16 w-16 rounded-xl object-cover"
                  />

                </td>

                <td className="p-4">

                  <h4 className="font-semibold">
                    {event.title}
                  </h4>

                  <p className="text-sm text-slate-500">
                    {event.location}
                  </p>

                </td>

                <td className="p-4">

                  <div className="flex items-center gap-2">

                    <Calendar size={16} />

{new Date(
  event.date
).toLocaleDateString()}
                  </div>

                </td>

                <td className="p-4">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
event.status === "UPCOMING"
  ? "bg-blue-100 text-blue-700"
  : "bg-green-100 text-green-700"                    }`}
                  >
                    {event.status}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <Link
                      to={`/events/${event._id}`}
                    >
                      <Eye size={18} />
                    </Link>

                    <Link
                      to={`/events/edit/${event._id}`}
                    >
                      <Pencil size={18} />
                    </Link>

                    <button
                      onClick={() =>
                        deleteEvent(event._id)
                      }
                    >
                      <Trash2
                        size={18}
                        className="text-red-600"
                      />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

            {!filtered.length && (

              <tr>

                <td
                  colSpan={5}
                  className="p-10 text-center text-slate-500"
                >
                  No Events Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Events;