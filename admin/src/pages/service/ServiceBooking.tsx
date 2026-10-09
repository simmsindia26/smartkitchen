import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Loader2,
  Search,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Booking {
  _id: string;

  bookingCode: string;

  service: string;

  customerName: string;

  phone: string;

  email?: string;

  address: string;

  preferredDate: string;

  preferredTime: string;

  note?: string;

  amount: number;

  status: string;

  adminNote?: string;

  createdAt: string;

  payment: {
    method: string;

    status: string;

    paymentCode: string;

    transactionId?: string;

    submittedAt?: string | null;

    confirmedAt?: string | null;

    note?: string;
  };
}

const SERVICE_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
];

const PAYMENT_STATUSES = [
  "PENDING",
  "SUBMITTED",
  "PAID",
  "REJECTED",
];

const ServiceBookings = () => {
  const [bookings, setBookings] =
    useState<Booking[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("ALL");

  const [updating, setUpdating] =
    useState<string | null>(null);

  const loadBookings = async () => {
    try {
      setLoading(true);

      const response =
        await api.get(
          "/service-bookings"
        );

      setBookings(
        response.data?.data || []
      );
    } catch (error: any) {
      console.error(
        "Load bookings error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load service bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  /*
   * ==========================================================
   * UPDATE SERVICE STATUS
   * ==========================================================
   */

  const updateStatus = async (
    id: string,
    status: string
  ) => {
    try {
      setUpdating(id);

      await api.patch(
        `/service-bookings/${id}/status`,
        {
          status,
        }
      );

      toast.success(
        "Booking status updated."
      );

      await loadBookings();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update status."
      );
    } finally {
      setUpdating(null);
    }
  };

  /*
   * ==========================================================
   * UPDATE PAYMENT
   * ==========================================================
   */

  const updatePayment = async (
    id: string,
    status: string
  ) => {
    try {
      setUpdating(id);

      await api.patch(
        `/service-bookings/${id}/payment`,
        {
          status,
        }
      );

      toast.success(
        status === "PAID"
          ? "Payment confirmed."
          : "Payment status updated."
      );

      await loadBookings();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update payment."
      );
    } finally {
      setUpdating(null);
    }
  };

  /*
   * ==========================================================
   * FILTER
   * ==========================================================
   */

  const filteredBookings =
    bookings.filter((booking) => {
      const query =
        search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        booking.bookingCode
          .toLowerCase()
          .includes(query) ||
        booking.customerName
          .toLowerCase()
          .includes(query) ||
        booking.phone
          .toLowerCase()
          .includes(query) ||
        booking.service
          .toLowerCase()
          .includes(query) ||
        booking.payment.paymentCode
          .toLowerCase()
          .includes(query);

      const matchesStatus =
        statusFilter === "ALL" ||
        booking.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });

  /*
   * ==========================================================
   * STATUS STYLE
   * ==========================================================
   */

  const statusClass = (
    status: string
  ) => {
    switch (status) {
      case "CONFIRMED":
        return "bg-blue-100 text-blue-700";

      case "IN_PROGRESS":
        return "bg-purple-100 text-purple-700";

      case "COMPLETED":
        return "bg-green-100 text-green-700";

      case "CANCELLED":
        return "bg-red-100 text-red-700";

      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  const paymentClass = (
    status: string
  ) => {
    switch (status) {
      case "PAID":
        return "bg-green-100 text-green-700";

      case "SUBMITTED":
        return "bg-blue-100 text-blue-700";

      case "REJECTED":
        return "bg-red-100 text-red-700";

      default:
        return "bg-amber-100 text-amber-700";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2
          size={38}
          className="animate-spin text-[hsl(var(--primary))]"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--paper))] p-4 md:p-8">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--primary))]">
              Administration
            </p>

            <h1 className="mt-1 font-display text-3xl font-black md:text-4xl">
              Service Bookings
            </h1>

            <p className="mt-2 text-sm text-[hsl(var(--ink))/0.6]">
              Manage service requests and
              manually confirm payments.
            </p>
          </div>

          <div className="bg-white px-5 py-3 paper-border">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.5]">
              Total Bookings
            </p>

            <p className="font-display text-2xl font-black">
              {bookings.length}
            </p>
          </div>

        </div>

        {/* FILTERS */}

        <div className="mb-6 grid gap-3 md:grid-cols-[1fr_220px]">

          <div className="relative">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[hsl(var(--ink))/0.4]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search booking, customer, phone, service..."
              className="h-12 w-full bg-white pl-11 pr-4 outline-none paper-border"
            />

          </div>

          <div className="relative">

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
              className="h-12 w-full appearance-none bg-white px-4 pr-10 outline-none paper-border"
            >
              <option value="ALL">
                All Status
              </option>

              {SERVICE_STATUSES.map(
                (status) => (
                  <option
                    key={status}
                    value={status}
                  >
                    {status.replace(
                      "_",
                      " "
                    )}
                  </option>
                )
              )}
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
            />

          </div>
        </div>

        {/* BOOKINGS */}

        <div className="space-y-5">

          {filteredBookings.length ===
            0 && (
            <div className="bg-white p-12 text-center paper-border">
              <p className="font-display text-xl font-bold">
                No service bookings found.
              </p>

              <p className="mt-2 text-sm text-[hsl(var(--ink))/0.55]">
                Try changing your search or
                status filter.
              </p>
            </div>
          )}

          {filteredBookings.map(
            (booking) => (
              <div
                key={booking._id}
                className="bg-white p-5 paper-border shadow-paper md:p-7"
              >

                {/* TOP */}

                <div className="flex flex-col gap-4 border-b pb-5 lg:flex-row lg:items-start lg:justify-between">

                  <div>

                    <div className="flex flex-wrap items-center gap-2">

                      <span className="bg-[hsl(var(--ink))] px-3 py-1 font-mono text-xs font-bold text-white">
                        {booking.bookingCode}
                      </span>

                      <span
                        className={`px-3 py-1 font-mono text-[10px] font-bold uppercase ${statusClass(
                          booking.status
                        )}`}
                      >
                        {booking.status.replace(
                          "_",
                          " "
                        )}
                      </span>

                      <span
                        className={`px-3 py-1 font-mono text-[10px] font-bold uppercase ${paymentClass(
                          booking.payment
                            .status
                        )}`}
                      >
                        Payment:{" "}
                        {booking.payment.status}
                      </span>

                    </div>

                    <h2 className="mt-3 font-display text-2xl font-bold">
                      {booking.service}
                    </h2>

                    <p className="mt-1 text-sm text-[hsl(var(--ink))/0.55]">
                      Created{" "}
                      {new Date(
                        booking.createdAt
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </p>

                  </div>

                  <div className="text-left lg:text-right">

                    <p className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--ink))/0.5]">
                      Amount
                    </p>

                    <p className="font-display text-3xl font-black text-[hsl(var(--primary))]">
                      ₹
                      {Number(
                        booking.amount
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </p>

                  </div>

                </div>

                {/* DETAILS */}

                <div className="grid gap-6 py-6 md:grid-cols-2 lg:grid-cols-4">

                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.45]">
                      Customer
                    </p>

                    <p className="mt-1 font-semibold">
                      {booking.customerName}
                    </p>

                    <p className="mt-1 text-sm">
                      {booking.phone}
                    </p>

                    {booking.email && (
                      <p className="mt-1 break-all text-xs text-[hsl(var(--ink))/0.55]">
                        {booking.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.45]">
                      Schedule
                    </p>

                    <p className="mt-1 font-semibold">
                      {new Date(
                        booking.preferredDate
                      ).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </p>

                    <p className="mt-1 text-sm">
                      {booking.preferredTime}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.45]">
                      Address
                    </p>

                    <p className="mt-1 text-sm leading-relaxed">
                      {booking.address}
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.45]">
                      Payment Reference
                    </p>

                    <p className="mt-1 break-all font-mono text-sm font-bold">
                      {booking.payment.paymentCode}
                    </p>

                    {booking.payment
                      .transactionId && (
                      <p className="mt-2 break-all text-xs text-[hsl(var(--ink))/0.55]">
                        TXN:{" "}
                        {
                          booking.payment
                            .transactionId
                        }
                      </p>
                    )}
                  </div>

                </div>

                {/* NOTE */}

                {(booking.note ||
                  booking.payment.note) && (
                  <div className="mb-5 bg-[hsl(var(--paper))] p-4 paper-border">

                    {booking.note && (
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.45]">
                          Customer Note
                        </p>

                        <p className="mt-1 text-sm">
                          {booking.note}
                        </p>
                      </div>
                    )}

                    {booking.payment
                      .note && (
                      <div className="mt-3 border-t pt-3">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.45]">
                          Payment Note
                        </p>

                        <p className="mt-1 text-sm">
                          {
                            booking.payment
                              .note
                          }
                        </p>
                      </div>
                    )}

                  </div>
                )}

                {/* ACTIONS */}

                <div className="grid gap-4 border-t pt-5 lg:grid-cols-2">

                  {/* SERVICE STATUS */}

                  <div>
                    <label className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.5]">
                      Service Status
                    </label>

                    <div className="relative">

                      <select
                        value={
                          booking.status
                        }
                        disabled={
                          updating ===
                          booking._id
                        }
                        onChange={(e) =>
                          updateStatus(
                            booking._id,
                            e.target.value
                          )
                        }
                        className="h-12 w-full appearance-none bg-[hsl(var(--paper))] px-4 pr-10 font-semibold outline-none paper-border disabled:opacity-50"
                      >
                        {SERVICE_STATUSES.map(
                          (status) => (
                            <option
                              key={status}
                              value={status}
                            >
                              {status.replace(
                                "_",
                                " "
                              )}
                            </option>
                          )
                        )}
                      </select>

                      <ChevronDown
                        size={17}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                      />

                    </div>
                  </div>

                  {/* PAYMENT STATUS */}

                  <div>
                    <label className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.5]">
                      Manual Payment Confirmation
                    </label>

                    <div className="flex gap-2">

                      <button
                        type="button"
                        disabled={
                          updating ===
                          booking._id ||
                          booking.payment
                            .status ===
                            "PAID"
                        }
                        onClick={() =>
                          updatePayment(
                            booking._id,
                            "PAID"
                          )
                        }
                        className="flex h-12 flex-1 items-center justify-center gap-2 bg-green-600 px-4 font-mono text-xs font-bold uppercase text-white paper-border disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {updating ===
                        booking._id ? (
                          <Loader2
                            size={16}
                            className="animate-spin"
                          />
                        ) : (
                          <CheckCircle2
                            size={16}
                          />
                        )}

                        Confirm Payment
                      </button>

                      <button
                        type="button"
                        disabled={
                          updating ===
                          booking._id ||
                          booking.payment
                            .status ===
                            "REJECTED"
                        }
                        onClick={() =>
                          updatePayment(
                            booking._id,
                            "REJECTED"
                          )
                        }
                        className="flex h-12 items-center justify-center gap-2 bg-red-600 px-4 font-mono text-xs font-bold uppercase text-white paper-border disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <XCircle
                          size={16}
                        />

                        Reject
                      </button>

                    </div>
                  </div>

                </div>

              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceBookings;
