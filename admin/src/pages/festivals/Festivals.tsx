import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  Eye,
  CalendarDays,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Festival {
  _id: string;
  name: string;
  slug: string;

  banner?: {
    url?: string;
    public_id?: string;
  };

  status: "ACTIVE" | "INACTIVE";

  isCurrent: boolean;

  startDate: string;
  endDate: string;

  description?: string;
}

const Festivals = () => {
  const [festivals, setFestivals] =
    useState<Festival[]>([]);

  const [keyword, setKeyword] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  /* ============================================================
     LOAD FESTIVALS
  ============================================================ */

  const loadFestivals = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        "/festivals",
        {
          params: {
            search: keyword,
          },
        }
      );

      console.log(
        "Festival API Response:",
        res.data
      );

      const responseData =
        res.data?.data;

      /*
       * Supports both:
       *
       * 1. data: [...]
       *
       * 2. data: {
       *      festivals: [...]
       *    }
       */

      if (
        Array.isArray(responseData)
      ) {
        setFestivals(
          responseData
        );
      } else if (
        Array.isArray(
          responseData?.festivals
        )
      ) {
        setFestivals(
          responseData.festivals
        );
      } else if (
        Array.isArray(
          res.data?.festivals
        )
      ) {
        setFestivals(
          res.data.festivals
        );
      } else {
        console.error(
          "Unexpected festival response:",
          res.data
        );

        setFestivals([]);
      }

    } catch (error: any) {
      console.error(
        "Load festivals error:",
        error
      );

      setFestivals([]);

      toast.error(
        error.response?.data?.message ||
          "Unable to load festivals."
      );

    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     INITIAL LOAD
  ============================================================ */

  useEffect(() => {
    loadFestivals();
  }, []);

  /* ============================================================
     DELETE FESTIVAL
  ============================================================ */

  const deleteFestival = async (
    slug: string
  ) => {
    const confirmed =
      window.confirm(
        "Delete this festival?"
      );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(
        `/festivals/${slug}`
      );

      toast.success(
        "Festival deleted successfully."
      );

      await loadFestivals();

    } catch (error: any) {
      console.error(
        "Delete festival error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to delete festival."
      );
    }
  };

  /* ============================================================
     FORMAT DATE
  ============================================================ */

  const formatDate = (
    date?: string
  ) => {
    if (!date) {
      return "-";
    }

    const parsedDate =
      new Date(date);

    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {
      return "-";
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  /* ============================================================
     PAGE
  ============================================================ */

  return (
    <div className="space-y-8">

      {/* ========================================================
          HEADER
      ======================================================== */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-4xl font-bold text-slate-900">
            Festivals
          </h1>

          <p className="mt-2 text-slate-500">
            Manage seasonal campaigns
            and festivals.
          </p>

        </div>

        <Link
          to="/festivals/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white transition hover:bg-emerald-700"
        >
          <Plus size={18} />

          Add Festival
        </Link>

      </div>

      {/* ========================================================
          SEARCH
      ======================================================== */}

      <div className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm lg:flex-row">

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            type="text"
            value={keyword}
            onChange={(e) =>
              setKeyword(
                e.target.value
              )
            }
            onKeyDown={(e) => {
              if (
                e.key === "Enter"
              ) {
                loadFestivals();
              }
            }}
            placeholder="Search Festival..."
            className="h-12 w-full rounded-xl border border-slate-200 pl-11 pr-4 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />

        </div>

        <button
          type="button"
          onClick={loadFestivals}
          disabled={loading}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >

          <RefreshCw
            size={18}
            className={
              loading
                ? "animate-spin"
                : ""
            }
          />

          Search

        </button>

      </div>

      {/* ========================================================
          TABLE
      ======================================================== */}

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1050px]">

            <thead className="bg-slate-100">

              <tr>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Image
                </th>

                <th className="px-4 py-4 text-left text-sm font-semibold text-slate-700">
                  Festival
                </th>

                <th className="px-4 py-4 text-left text-sm font-semibold text-slate-700">
                  Duration
                </th>

                <th className="px-4 py-4 text-left text-sm font-semibold text-slate-700">
                  Current
                </th>

                <th className="px-4 py-4 text-left text-sm font-semibold text-slate-700">
                  Status
                </th>

                <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {/* ==================================================
                  LOADING
              ================================================== */}

              {loading && (

                <tr>

                  <td
                    colSpan={6}
                    className="py-20"
                  >

                    <div className="flex flex-col items-center justify-center gap-3 text-slate-500">

                      <RefreshCw
                        size={28}
                        className="animate-spin"
                      />

                      <span>
                        Loading festivals...
                      </span>

                    </div>

                  </td>

                </tr>

              )}

              {/* ==================================================
                  EMPTY
              ================================================== */}

              {!loading &&
                festivals.length === 0 && (

                  <tr>

                    <td
                      colSpan={6}
                      className="py-20 text-center"
                    >

                      <div className="flex flex-col items-center">

                        <CalendarDays
                          size={40}
                          className="mb-3 text-slate-300"
                        />

                        <p className="font-medium text-slate-700">
                          No Festivals Found
                        </p>

                        <p className="mt-1 text-sm text-slate-400">
                          Try another search
                          or add a new festival.
                        </p>

                      </div>

                    </td>

                  </tr>

                )}

              {/* ==================================================
                  FESTIVALS
              ================================================== */}

              {!loading &&
                Array.isArray(
                  festivals
                ) &&
                festivals.map(
                  (festival) => (

                    <tr
                      key={
                        festival._id
                      }
                      className="border-t border-slate-100 transition hover:bg-slate-50"
                    >

                      {/* IMAGE */}

                      <td className="px-6 py-4">

                        <img
                          src={
                            festival
                              .banner
                              ?.url ||
                            "https://placehold.co/120x80?text=Festival"
                          }
                          alt={
                            festival.name
                          }
                          className="h-14 w-20 rounded-xl object-cover"
                        />

                      </td>

                      {/* FESTIVAL */}

                      <td className="px-4 py-4">

                        <div>

                          <h4 className="font-semibold text-slate-900">
                            {
                              festival.name
                            }
                          </h4>

                          <p className="mt-1 text-sm text-slate-500">
                            /
                            {
                              festival.slug
                            }
                          </p>

                        </div>

                      </td>

                      {/* DURATION */}

                      <td className="px-4 py-4">

                        <div className="flex items-center gap-2 text-sm text-slate-600">

                          <CalendarDays
                            size={16}
                            className="text-slate-400"
                          />

                          <div>

                            <p>
                              {formatDate(
                                festival.startDate
                              )}
                            </p>

                            <p className="text-xs text-slate-400">
                              to{" "}
                              {formatDate(
                                festival.endDate
                              )}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* CURRENT */}

                      <td className="px-4 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            festival.isCurrent
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >

                          {festival.isCurrent
                            ? "Current"
                            : "No"}

                        </span>

                      </td>

                      {/* STATUS */}

                      <td className="px-4 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            festival.status ===
                            "ACTIVE"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >

                          {
                            festival.status
                          }

                        </span>

                      </td>

                      {/* ACTION */}

                      <td className="px-6 py-4">

                        <div className="flex justify-center gap-2">

                          {/* VIEW */}

                          <Link
                            to={`/festivals/${festival.slug}`}
                            title="View Festival"
                            className="rounded-lg bg-slate-100 p-2 text-slate-700 transition hover:bg-slate-200"
                          >

                            <Eye
                              size={18}
                            />

                          </Link>

                          {/* EDIT */}

                          <Link
                            to={`/festivals/edit/${festival.slug}`}
                            title="Edit Festival"
                            className="rounded-lg bg-blue-100 p-2 text-blue-700 transition hover:bg-blue-200"
                          >

                            <Pencil
                              size={18}
                            />

                          </Link>

                          {/* DELETE */}

                          <button
                            type="button"
                            onClick={() =>
                              deleteFestival(
                                festival.slug
                              )
                            }
                            title="Delete Festival"
                            className="rounded-lg bg-red-100 p-2 text-red-700 transition hover:bg-red-200"
                          >

                            <Trash2
                              size={18}
                            />

                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Festivals;