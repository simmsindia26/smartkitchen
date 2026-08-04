import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  CalendarDays,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Festival {
  _id: string;

  name: string;

  slug: string;

  banner: {
    url: string;
    public_id: string;
  };

  status: "ACTIVE" | "INACTIVE";

  isCurrent: boolean;

  startDate: string;

  endDate: string;
}

const Festivals = () => {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);

  const loadFestivals = async () => {
    try {
      setLoading(true);

      const res = await api.get("/festivals", {
        params: {
          search: keyword,
        },
      });

setFestivals(res.data.data.festivals || []);
    } catch {
      toast.error("Unable to load festivals.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFestivals();
  }, []);

  const deleteFestival = async (id: string) => {
    if (!window.confirm("Delete this festival?")) return;

    try {
      await api.delete(`/festivals/${id}`);

      toast.success("Festival deleted.");

      loadFestivals();
    } catch {
      toast.error("Unable to delete festival.");
    }
  };

  return (
    <div>

      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Festivals
          </h1>

          <p className="mt-2 text-slate-500">
            Manage seasonal campaigns and festivals.
          </p>

        </div>

        <Link
          to="/festivals/add"
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-white"
        >

          <Plus size={18} />

          Add Festival

        </Link>

      </div>

      <div className="mb-6 flex gap-4 rounded-3xl bg-white p-5 shadow-sm">

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search Festival..."
            className="h-12 w-full rounded-xl border pl-11 pr-4 outline-none"
          />

        </div>

        <button
          onClick={loadFestivals}
          className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 text-white"
        >

          <RefreshCw size={18} />

          Search

        </button>

      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-6 py-4 text-left">
                Image
              </th>

              <th className="text-left">
                Festival
              </th>

              <th className="text-left">
                Duration
              </th>

              <th className="text-left">
                Products
              </th>

              <th className="text-left">
                Featured
              </th>

              <th className="text-left">
                Status
              </th>

              <th className="text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {loading ? (
              <tr>

                <td
                  colSpan={7}
                  className="py-20 text-center"
                >
                  Loading...
                </td>

              </tr>
            ) : festivals.length === 0 ? (
              <tr>

                <td
                  colSpan={7}
                  className="py-20 text-center"
                >
                  No Festivals Found
                </td>

              </tr>
            ) : (
              festivals.map((festival) => (
                <tr
                  key={festival._id}
                  className="border-t"
                >

                  <td className="px-6 py-4">

                   <img
  src={
    festival.banner?.url ||
    "https://placehold.co/60x60"
  }
  className="h-14 w-14 rounded-xl object-cover"
/>

                  </td>

                  <td>

                    <h4 className="font-semibold">
                      {festival.name}
                    </h4>

                    <p className="text-sm text-slate-500">
                      {festival.slug}
                    </p>

                  </td>

                  <td>

                    <div className="flex items-center gap-2">

                      <CalendarDays size={16} />

                      <span className="text-sm">

                        {new Date(
                          festival.startDate
                        ).toLocaleDateString()}{" "}
                        -

                        {" "}

                        {new Date(
                          festival.endDate
                        ).toLocaleDateString()}

                      </span>

                    </div>

                  </td>

                 
                 <td>

  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold ${
      festival.isCurrent
        ? "bg-green-100 text-green-700"
        : "bg-slate-100 text-slate-600"
    }`}
  >
    {festival.isCurrent
      ? "Current"
      : "Upcoming"}
  </span>

</td>

                  <td>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        festival.status ===
                        "ACTIVE"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {festival.status}
                    </span>

                  </td>

                  <td>

                    <div className="flex justify-center gap-3">

                      <Link
                        to={`/festivals/edit/${festival._id}`}
                        className="rounded-lg bg-blue-100 p-2 text-blue-700"
                      >
                        <Pencil size={18} />
                      </Link>

                      <button
                        onClick={() =>
                          deleteFestival(
                            festival._id
                          )
                        }
                        className="rounded-lg bg-red-100 p-2 text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Festivals;