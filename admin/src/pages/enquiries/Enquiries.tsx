import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  Eye,
  Mail,
  Phone,
  X,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Enquiry {
  _id: string;

  name: string;

  email: string;

  phone?: string;

  subject?: string;

  message: string;

  isRead: boolean;

  createdAt: string;

  updatedAt?: string;
}

const Enquiries = () => {
  const [enquiries, setEnquiries] =
    useState<Enquiry[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [selected, setSelected] =
    useState<Enquiry | null>(null);

  /* ============================================================
     LOAD ENQUIRIES
  ============================================================ */

  const loadEnquiries = async () => {
    try {
      setLoading(true);

      const res =
        await api.get("/contact");

      console.log(
        "ENQUIRIES RESPONSE:",
        res.data
      );

      const data =
        res.data?.data;

      if (Array.isArray(data)) {
        setEnquiries(data);
      } else if (
        Array.isArray(data?.contacts)
      ) {
        setEnquiries(
          data.contacts
        );
      } else {
        setEnquiries([]);
      }

    } catch (error: any) {
      console.error(
        "Load enquiries error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load enquiries."
      );

      setEnquiries([]);

    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     INITIAL LOAD
  ============================================================ */

  useEffect(() => {
    loadEnquiries();
  }, []);

  /* ============================================================
     MARK AS READ
  ============================================================ */

  const markAsRead = async (
    id: string
  ) => {
    try {
      await api.put(
        `/contact/${id}/read`
      );

      setEnquiries((prev) =>
        prev.map((item) =>
          item._id === id
            ? {
                ...item,
                isRead: true,
              }
            : item
        )
      );

      setSelected((prev) =>
        prev?._id === id
          ? {
              ...prev,
              isRead: true,
            }
          : prev
      );

      toast.success(
        "Enquiry marked as read."
      );

    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update enquiry."
      );
    }
  };

  /* ============================================================
     OPEN ENQUIRY
  ============================================================ */

  const openEnquiry = async (
    enquiry: Enquiry
  ) => {
    setSelected(enquiry);

    if (!enquiry.isRead) {
      await markAsRead(
        enquiry._id
      );
    }
  };

  /* ============================================================
     SEARCH
  ============================================================ */

  const filteredEnquiries =
    enquiries.filter(
      (enquiry) => {
        const keyword =
          search
            .toLowerCase()
            .trim();

        if (!keyword) {
          return true;
        }

        return (
          enquiry.name
            ?.toLowerCase()
            .includes(keyword) ||
          enquiry.email
            ?.toLowerCase()
            .includes(keyword) ||
          enquiry.phone
            ?.toLowerCase()
            .includes(keyword) ||
          enquiry.subject
            ?.toLowerCase()
            .includes(keyword) ||
          enquiry.message
            ?.toLowerCase()
            .includes(keyword)
        );
      }
    );

  /* ============================================================
     COUNTS
  ============================================================ */

  const unreadCount =
    enquiries.filter(
      (item) =>
        !item.isRead
    ).length;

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
            Enquiries
          </h1>

          <p className="mt-2 text-slate-500">
            Manage customer enquiries and contact messages.
          </p>

        </div>

        <button
          type="button"
          onClick={loadEnquiries}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 transition hover:bg-slate-100 disabled:opacity-50"
        >

          <RefreshCw
            size={18}
            className={
              loading
                ? "animate-spin"
                : ""
            }
          />

          Refresh

        </button>

      </div>

      {/* ========================================================
          STATISTICS
      ======================================================== */}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        <div className="rounded-3xl bg-white p-6 shadow-sm">

          <p className="text-sm text-slate-500">
            Total Enquiries
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {enquiries.length}
          </h2>

        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">

          <p className="text-sm text-slate-500">
            Unread
          </p>

          <h2 className="mt-2 text-3xl font-bold text-emerald-600">
            {unreadCount}
          </h2>

        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">

          <p className="text-sm text-slate-500">
            Read
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {enquiries.length -
              unreadCount}
          </h2>

        </div>

      </div>

      {/* ========================================================
          SEARCH
      ======================================================== */}

      <div className="relative">

        <Search
          size={18}
          className="absolute left-4 top-3.5 text-slate-400"
        />

        <input
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          placeholder="Search name, email, phone, subject or message..."
          className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        />

      </div>

      {/* ========================================================
          TABLE
      ======================================================== */}

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            <thead className="bg-slate-100">

              <tr>

                <th className="p-4 text-left">
                  Customer
                </th>

                <th className="p-4 text-left">
                  Subject
                </th>

                <th className="p-4 text-left">
                  Message
                </th>

                <th className="p-4 text-center">
                  Status
                </th>

                <th className="p-4 text-center">
                  Date
                </th>

                <th className="p-4 text-center">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {/* LOADING */}

              {loading && (

                <tr>

                  <td
                    colSpan={6}
                    className="p-16 text-center text-slate-500"
                  >

                    <div className="flex items-center justify-center gap-3">

                      <RefreshCw
                        size={22}
                        className="animate-spin"
                      />

                      Loading enquiries...

                    </div>

                  </td>

                </tr>

              )}

              {/* EMPTY */}

              {!loading &&
                filteredEnquiries.length ===
                  0 && (

                  <tr>

                    <td
                      colSpan={6}
                      className="p-16 text-center text-slate-500"
                    >

                      No enquiries found.

                    </td>

                  </tr>

                )}

              {/* DATA */}

              {!loading &&
                filteredEnquiries.map(
                  (enquiry) => (

                    <tr
                      key={
                        enquiry._id
                      }
                      className={`border-t transition hover:bg-slate-50 ${
                        !enquiry.isRead
                          ? "bg-emerald-50/30"
                          : ""
                      }`}
                    >

                      {/* CUSTOMER */}

                      <td className="p-4">

                        <div>

                          <div className="flex items-center gap-2">

                            {!enquiry.isRead && (

                              <span className="h-2 w-2 rounded-full bg-emerald-600" />

                            )}

                            <h4 className="font-semibold">
                              {
                                enquiry.name
                              }
                            </h4>

                          </div>

                          <div className="mt-2 space-y-1">

                            <div className="flex items-center gap-2 text-sm text-slate-500">

                              <Mail
                                size={14}
                              />

                              {
                                enquiry.email
                              }

                            </div>

                            {enquiry.phone && (

                              <div className="flex items-center gap-2 text-sm text-slate-500">

                                <Phone
                                  size={14}
                                />

                                {
                                  enquiry.phone
                                }

                              </div>

                            )}

                          </div>

                        </div>

                      </td>

                      {/* SUBJECT */}

                      <td className="p-4">

                        <span className="font-medium text-slate-800">

                          {
                            enquiry.subject ||
                            "No Subject"
                          }

                        </span>

                      </td>

                      {/* MESSAGE */}

                      <td className="max-w-md p-4">

                        <p className="line-clamp-2 text-sm text-slate-500">

                          {
                            enquiry.message
                          }

                        </p>

                      </td>

                      {/* STATUS */}

                      <td className="p-4 text-center">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            enquiry.isRead
                              ? "bg-slate-100 text-slate-600"
                              : "bg-emerald-100 text-emerald-700"
                          }`}
                        >

                          {enquiry.isRead
                            ? "READ"
                            : "NEW"}

                        </span>

                      </td>

                      {/* DATE */}

                      <td className="p-4 text-center text-sm text-slate-500">

                        {new Date(
                          enquiry.createdAt
                        ).toLocaleDateString(
                          "en-IN"
                        )}

                      </td>

                      {/* ACTION */}

                      <td className="p-4">

                        <div className="flex justify-center">

                          <button
                            type="button"
                            onClick={() =>
                              openEnquiry(
                                enquiry
                              )
                            }
                            title="View Enquiry"
                            className="rounded-lg p-2 transition hover:bg-slate-100"
                          >

                            <Eye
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

      {/* ========================================================
          DETAILS MODAL
      ======================================================== */}

      {selected && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

            {/* HEADER */}

            <div className="flex items-center justify-between border-b p-6">

              <div>

                <h2 className="text-2xl font-bold">
                  Enquiry Details
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {new Date(
                    selected.createdAt
                  ).toLocaleString(
                    "en-IN"
                  )}
                </p>

              </div>

              <button
                type="button"
                onClick={() =>
                  setSelected(null)
                }
                className="rounded-xl p-2 hover:bg-slate-100"
              >

                <X size={20} />

              </button>

            </div>

            {/* CONTENT */}

            <div className="space-y-6 p-6">

              {/* CUSTOMER */}

              <div className="rounded-2xl bg-slate-50 p-5">

                <h3 className="mb-4 font-semibold">
                  Customer Information
                </h3>

                <div className="space-y-3">

                  <div>

                    <p className="text-xs uppercase text-slate-400">
                      Name
                    </p>

                    <p className="font-medium">
                      {
                        selected.name
                      }
                    </p>

                  </div>

                  <div>

                    <p className="text-xs uppercase text-slate-400">
                      Email
                    </p>

                    <a
                      href={`mailto:${selected.email}`}
                      className="font-medium text-emerald-700 hover:underline"
                    >
                      {
                        selected.email
                      }
                    </a>

                  </div>

                  {selected.phone && (

                    <div>

                      <p className="text-xs uppercase text-slate-400">
                        Phone
                      </p>

                      <a
                        href={`tel:${selected.phone}`}
                        className="font-medium text-emerald-700 hover:underline"
                      >
                        {
                          selected.phone
                        }
                      </a>

                    </div>

                  )}

                </div>

              </div>

              {/* SUBJECT */}

              <div>

                <p className="text-xs font-semibold uppercase text-slate-400">
                  Subject
                </p>

                <h3 className="mt-2 text-xl font-semibold">
                  {
                    selected.subject ||
                    "No Subject"
                  }
                </h3>

              </div>

              {/* MESSAGE */}

              <div>

                <p className="text-xs font-semibold uppercase text-slate-400">
                  Message
                </p>

                <div className="mt-3 whitespace-pre-wrap rounded-2xl border bg-white p-5 leading-7 text-slate-700">
                  {
                    selected.message
                  }
                </div>

              </div>

            </div>

            {/* FOOTER */}

            <div className="flex justify-end border-t p-6">

              <button
                type="button"
                onClick={() =>
                  setSelected(null)
                }
                className="rounded-xl border px-6 py-3 font-medium hover:bg-slate-100"
              >

                Close

              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Enquiries;