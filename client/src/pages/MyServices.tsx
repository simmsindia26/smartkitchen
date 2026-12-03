import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Loader2,
  MapPin,
  PackageCheck,
  Phone,
  RefreshCw,
  Search,
  Wrench,
  XCircle,
  ArrowRight,
  Leaf,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

interface ServicePayment {
  method?: "MANUAL" | "UPI";
  status?: "PENDING" | "SUBMITTED" | "PAID" | "REJECTED";
  paymentCode?: string;
  transactionId?: string;
  submittedAt?: string;
  confirmedAt?: string;
  note?: string;
}

interface ServiceBooking {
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

  status:
    | "PENDING"
    | "CONFIRMED"
    | "IN_PROGRESS"
    | "COMPLETED"
    | "CANCELLED";

  payment?: ServicePayment;
  adminNote?: string;
  createdAt: string;
  updatedAt: string;
}

const MyServices = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState<ServiceBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  /* ============================================================
     FETCH BOOKINGS
  ============================================================ */

  const fetchBookings = useCallback(
    async (showRefresh = false) => {
      try {
        setError("");

        if (showRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const response = await api.get(
          "/service-bookings/my-bookings"
        );

        const data =
          response?.data?.data ??
          response?.data?.bookings ??
          response?.data ??
          [];

        setBookings(Array.isArray(data) ? data : []);
      } catch (err: any) {
        console.error("Service bookings error:", err);

        setError(
          err?.response?.data?.message ||
            "Unable to load your booked services."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  /* ============================================================
     FILTER BOOKINGS
  ============================================================ */

  const filteredBookings = useMemo(() => {
    const query = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesSearch =
        !query ||
        booking.bookingCode
          ?.toLowerCase()
          .includes(query) ||
        booking.service
          ?.toLowerCase()
          .includes(query) ||
        booking.payment?.paymentCode
          ?.toLowerCase()
          .includes(query) ||
        booking.address
          ?.toLowerCase()
          .includes(query);

      const matchesStatus =
        statusFilter === "ALL" ||
        booking.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  /* ============================================================
     STATS
  ============================================================ */

  const stats = useMemo(() => {
    return {
      total: bookings.length,

      pending: bookings.filter(
        (item) => item.status === "PENDING"
      ).length,

      active: bookings.filter(
        (item) =>
          item.status === "CONFIRMED" ||
          item.status === "IN_PROGRESS"
      ).length,

      completed: bookings.filter(
        (item) => item.status === "COMPLETED"
      ).length,
    };
  }, [bookings]);

  /* ============================================================
     DATE FORMATTERS
  ============================================================ */

  const formatDate = (date: string) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatCreatedDate = (date: string) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  /* ============================================================
     STATUS STYLES
  ============================================================ */

  const getStatusStyle = (
    status: ServiceBooking["status"]
  ) => {
    switch (status) {
      case "CONFIRMED":
        return {
          className:
            "border-[#D7E4CB] bg-[#F1F6EB] text-[#58732D]",
          icon: <CheckCircle2 size={13} />,
          label: "Confirmed",
        };

      case "IN_PROGRESS":
        return {
          className:
            "border-[#D9E4E0] bg-[#EEF5F1] text-[#356552]",
          icon: (
            <Loader2
              size={13}
              className="animate-spin"
            />
          ),
          label: "In Progress",
        };

      case "COMPLETED":
        return {
          className:
            "border-[#D2E3D8] bg-[#EDF6F0] text-[#3C704E]",
          icon: <PackageCheck size={13} />,
          label: "Completed",
        };

      case "CANCELLED":
        return {
          className:
            "border-[#E9D7D0] bg-[#FCF3F0] text-[#A35B45]",
          icon: <XCircle size={13} />,
          label: "Cancelled",
        };

      default:
        return {
          className:
            "border-[#E8DFC2] bg-[#FBF7E9] text-[#9B7B20]",
          icon: <Clock3 size={13} />,
          label: "Pending",
        };
    }
  };

  /* ============================================================
     PAYMENT STYLES
  ============================================================ */

  const getPaymentStyle = (
    status: ServicePayment["status"] | undefined
  ) => {
    switch (status) {
      case "PAID":
        return {
          className:
            "border-[#D2E3D8] bg-[#EDF6F0] text-[#3C704E]",
          label: "Paid",
        };

      case "REJECTED":
        return {
          className:
            "border-[#E9D7D0] bg-[#FCF3F0] text-[#A35B45]",
          label: "Rejected",
        };

      case "SUBMITTED":
        return {
          className:
            "border-[#D9E4E0] bg-[#EEF5F1] text-[#356552]",
          label: "Submitted",
        };

      default:
        return {
          className:
            "border-[#E8DFC2] bg-[#FBF7E9] text-[#9B7B20]",
          label: "Payment Pending",
        };
    }
  };

  /* ============================================================
     LOADING
  ============================================================ */

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0C0D0E] px-4 py-20">
        <div className="mx-auto flex max-w-md flex-col items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E59819]/15 text-[#E59819]">
            <Leaf
              size={24}
              className="animate-pulse text-[#E59819]"
            />
          </div>

          <div className="mt-5 h-1.5 w-28 overflow-hidden rounded-full bg-[#E7E9DE]">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-[#E59819]" />
          </div>

          <p className="mt-4 text-sm text-[#9CA3AF]">
            Loading your services...
          </p>
        </div>
      </div>
    );
  }

  /* ============================================================
     MAIN
  ============================================================ */

  return (
    <div className="min-h-screen bg-[#0C0D0E] text-white">
      {/* ========================================================
          HEADER
      ======================================================== */}

      <section className="border-b border-white/[0.08] bg-[#131418]/85 backdrop-blur-xl backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div
                className="
                  inline-flex items-center gap-2
                  rounded-full
                  border border-[#E59819]/30
                  bg-[#E59819]/15 text-[#E59819]
                  px-3.5 py-1.5
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.16em]
                  text-[#E59819]
                "
              >
                <Wrench size={13} />
                Services
              </div>

              <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                My Booked Services
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#9CA3AF] sm:text-base">
                Track your service bookings, schedules,
                payment status and booking details in one
                place.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/book-service")}
              className="
                inline-flex items-center justify-center gap-2
                rounded-xl
                bg-[#E59819] text-black
                px-5 py-3.5
                text-sm font-semibold
                text-white
                shadow-[0_8px_25px_rgba(41,69,54,0.16)]
                transition-all
                hover:-translate-y-0.5
                hover:bg-[#20392B]
              "
            >
              Book New Service
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        {/* ======================================================
            ERROR
        ====================================================== */}

        {error && (
          <div
            className="
              mb-6
              rounded-2xl
              border border-[#E9D7D0]
              bg-[#FCF3F0]
              p-4
            "
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-[#A35B45]">
                {error}
              </p>

              <button
                type="button"
                onClick={() => fetchBookings()}
                className="
                  inline-flex items-center justify-center gap-2
                  rounded-xl
                  bg-[#A35B45]
                  px-4 py-2.5
                  text-sm font-semibold
                  text-white
                  transition
                  hover:bg-[#8F4D3B]
                "
              >
                <RefreshCw size={15} />
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* ======================================================
            STATS
        ====================================================== */}

        <div className="mb-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {/* Total */}
          <div
            className="
              rounded-2xl
              border border-white/10
              bg-[#131418]/90 text-white backdrop-blur-xl
              p-5
              shadow-[0_8px_30px_rgba(41,69,54,0.04)]
            "
          >
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
                Total
              </p>

              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
                <Wrench size={15} />
              </div>
            </div>

            <p className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              {stats.total}
            </p>

            <p className="mt-1 text-xs text-[#9CA3AF]">
              All bookings
            </p>
          </div>

          {/* Pending */}
          <div
            className="
              rounded-2xl
              border border-white/10
              bg-[#131418]/90 text-white backdrop-blur-xl
              p-5
              shadow-[0_8px_30px_rgba(41,69,54,0.04)]
            "
          >
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9B7B20]">
                Pending
              </p>

              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FBF7E9] text-[#9B7B20]">
                <Clock3 size={15} />
              </div>
            </div>

            <p className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              {stats.pending}
            </p>

            <p className="mt-1 text-xs text-[#9CA3AF]">
              Awaiting confirmation
            </p>
          </div>

          {/* Active */}
          <div
            className="
              rounded-2xl
              border border-white/10
              bg-[#131418]/90 text-white backdrop-blur-xl
              p-5
              shadow-[0_8px_30px_rgba(41,69,54,0.04)]
            "
          >
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#356552]">
                Active
              </p>

              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EEF5F1] text-[#356552]">
                <Wrench size={15} />
              </div>
            </div>

            <p className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              {stats.active}
            </p>

            <p className="mt-1 text-xs text-[#9CA3AF]">
              Confirmed / ongoing
            </p>
          </div>

          {/* Completed */}
          <div
            className="
              rounded-2xl
              border border-white/10
              bg-[#131418]/90 text-white backdrop-blur-xl
              p-5
              shadow-[0_8px_30px_rgba(41,69,54,0.04)]
            "
          >
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#3C704E]">
                Completed
              </p>

              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EDF6F0] text-[#3C704E]">
                <PackageCheck size={15} />
              </div>
            </div>

            <p className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
              {stats.completed}
            </p>

            <p className="mt-1 text-xs text-[#9CA3AF]">
              Successfully completed
            </p>
          </div>
        </div>

        {/* ======================================================
            FILTERS
        ====================================================== */}

        <div
          className="
            mb-7
            rounded-2xl
            border border-white/10
            bg-[#131418]/90 text-white backdrop-blur-xl
            p-4
            shadow-[0_8px_30px_rgba(41,69,54,0.04)]
            sm:p-5
          "
        >
          <div className="flex flex-col gap-3 lg:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search booking, service or payment code..."
                className="
                  h-12
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-[#0C0D0E]
                  pl-11 pr-4
                  text-sm
                  text-white
                  outline-none
                  transition
                  placeholder:text-gray-500
                  focus:border-[#6C7E32]
                  focus:ring-4
                  focus:ring-[#6C7E32]/10
                "
              />
            </div>

            {/* Status */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="
                h-12
                rounded-xl
                border border-white/10
                bg-[#0C0D0E]
                px-4
                text-sm
                font-medium
                text-white
                outline-none
                transition
                focus:border-[#6C7E32]
                focus:ring-4
                focus:ring-[#6C7E32]/10
                lg:min-w-[175px]
              "
            >
              <option value="ALL">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="IN_PROGRESS">
                In Progress
              </option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>

            {/* Refresh */}
            <button
              type="button"
              onClick={() => fetchBookings(true)}
              disabled={refreshing}
              className="
                inline-flex h-12
                items-center justify-center gap-2
                rounded-xl
                border border-white/10
                bg-[#131418]/90 text-white backdrop-blur-xl
                px-5
                text-sm font-semibold
                text-white
                transition
                hover:bg-[#E59819]/15 text-[#E59819]
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              <RefreshCw
                size={16}
                className={
                  refreshing ? "animate-spin" : ""
                }
              />
              Refresh
            </button>
          </div>
        </div>

        {/* ======================================================
            EMPTY
        ====================================================== */}

        {filteredBookings.length === 0 ? (
          <div
            className="
              rounded-3xl
              border border-white/10
              bg-[#131418]/90 text-white backdrop-blur-xl
              px-6 py-16
              text-center
              shadow-[0_8px_30px_rgba(41,69,54,0.04)]
            "
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
              <Wrench size={27} />
            </div>

            <h2 className="mt-5 font-display text-xl font-semibold text-white sm:text-2xl">
              {bookings.length === 0
                ? "No services booked yet"
                : "No matching bookings"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#9CA3AF]">
              {bookings.length === 0
                ? "Book your first service and it will appear here."
                : "Try changing your search or status filter."}
            </p>

            {bookings.length === 0 && (
              <button
                type="button"
                onClick={() => navigate("/book-service")}
                className="
                  mt-6
                  inline-flex items-center gap-2
                  rounded-xl
                  bg-[#E59819] text-black
                  px-5 py-3
                  text-sm font-semibold
                  text-white
                  transition
                  hover:bg-[#20392B]
                "
              >
                Book a Service
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        ) : (
          /* ====================================================
             BOOKINGS
          ==================================================== */

          <div className="space-y-5">
            {filteredBookings.map((booking) => {
              const status = getStatusStyle(
                booking.status
              );

              const payment = getPaymentStyle(
                booking.payment?.status
              );

              return (
                <article
                  key={booking._id}
                  className="
                    overflow-hidden
                    rounded-3xl
                    border border-white/10
                    bg-[#131418]/90 text-white backdrop-blur-xl
                    shadow-[0_8px_30px_rgba(41,69,54,0.04)]
                    transition
                    hover:shadow-[0_14px_45px_rgba(41,69,54,0.08)]
                  "
                >
                  {/* =================================================
                      CARD HEADER
                  ================================================= */}

                  <div className="border-b border-white/[0.08] p-5 sm:p-6">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex gap-4">
                        <div
                          className="
                            hidden h-14 w-14 shrink-0
                            items-center justify-center
                            rounded-2xl
                            bg-[#E59819]/15 text-[#E59819]
                            text-[#E59819]
                            sm:flex
                          "
                        >
                          <Wrench size={23} />
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="font-display text-lg font-semibold text-white sm:text-xl">
                              {booking.service}
                            </h2>

                            <span
                              className={`
                                inline-flex items-center gap-1.5
                                rounded-full
                                border
                                px-2.5 py-1
                                text-[10px]
                                font-bold
                                ${status.className}
                              `}
                            >
                              {status.icon}
                              {status.label}
                            </span>
                          </div>

                          <p className="mt-1 text-xs text-[#9CA3AF] sm:text-sm">
                            Booked on{" "}
                            {formatCreatedDate(
                              booking.createdAt
                            )}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            <span
                              className="
                                rounded-lg
                                bg-[#F5F5EF]
                                px-2.5 py-1.5
                                text-[10px]
                                font-bold
                                text-[#9CA3AF]
                              "
                            >
                              {booking.bookingCode}
                            </span>

                            {booking.payment?.paymentCode && (
                              <span
                                className="
                                  rounded-lg
                                  bg-[#F8F3DF]
                                  px-2.5 py-1.5
                                  text-[10px]
                                  font-bold
                                  text-[#9B7B20]
                                "
                              >
                                {booking.payment.paymentCode}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Amount */}
                      <div className="lg:text-right">
                        <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#9CA3AF]">
                          Service Amount
                        </p>

                        <p className="mt-1 font-display text-2xl font-semibold text-white">
                          ₹
                          {Number(
                            booking.amount || 0
                          ).toLocaleString("en-IN")}
                        </p>

                        <span
                          className={`
                            mt-2
                            inline-flex
                            rounded-full
                            border
                            px-2.5 py-1
                            text-[10px]
                            font-bold
                            ${payment.className}
                          `}
                        >
                          {payment.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* =================================================
                      DETAILS
                  ================================================= */}

                  <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
                    {/* Date */}
                    <div className="rounded-2xl bg-[#E59819]/15 text-[#E59819]/65 p-4">
                      <div className="flex items-center gap-2 text-[#9CA3AF]">
                        <CalendarDays size={15} />

                        <span className="text-[9px] font-bold uppercase tracking-[0.14em]">
                          Date
                        </span>
                      </div>

                      <p className="mt-2 text-sm font-semibold text-white">
                        {formatDate(
                          booking.preferredDate
                        )}
                      </p>
                    </div>

                    {/* Time */}
                    <div className="rounded-2xl bg-[#E59819]/15 text-[#E59819]/65 p-4">
                      <div className="flex items-center gap-2 text-[#9CA3AF]">
                        <Clock3 size={15} />

                        <span className="text-[9px] font-bold uppercase tracking-[0.14em]">
                          Time
                        </span>
                      </div>

                      <p className="mt-2 text-sm font-semibold text-white">
                        {booking.preferredTime ||
                          "Not specified"}
                      </p>
                    </div>

                    {/* Contact */}
                    <div className="rounded-2xl bg-[#E59819]/15 text-[#E59819]/65 p-4">
                      <div className="flex items-center gap-2 text-[#9CA3AF]">
                        <Phone size={15} />

                        <span className="text-[9px] font-bold uppercase tracking-[0.14em]">
                          Contact
                        </span>
                      </div>

                      <p className="mt-2 break-all text-sm font-semibold text-white">
                        {booking.phone}
                      </p>
                    </div>

                    {/* Payment */}
                    <div className="rounded-2xl bg-[#E59819]/15 text-[#E59819]/65 p-4">
                      <div className="flex items-center gap-2 text-[#9CA3AF]">
                        <CreditCard size={15} />

                        <span className="text-[9px] font-bold uppercase tracking-[0.14em]">
                          Payment
                        </span>
                      </div>

                      <p className="mt-2 text-sm font-semibold text-white">
                        {booking.payment?.method ===
                        "UPI"
                          ? "UPI"
                          : "Manual"}
                      </p>
                    </div>
                  </div>

                  {/* =================================================
                      ADDRESS
                  ================================================= */}

                  <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                    <div
                      className="
                        flex gap-3
                        rounded-2xl
                        border border-white/10
                        bg-[#0C0D0E]
                        p-4
                      "
                    >
                      <MapPin
                        size={18}
                        className="mt-0.5 shrink-0 text-[#E59819]"
                      />

                      <div className="min-w-0">
                        <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
                          Service Address
                        </p>

                        <p className="mt-1 text-sm leading-6 text-[#9CA3AF]">
                          {booking.address}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* =================================================
                      NOTES
                  ================================================= */}

                  {(booking.note ||
                    booking.adminNote) && (
                    <div className="border-t border-white/[0.08] px-5 py-5 sm:px-6">
                      <div className="grid gap-4 md:grid-cols-2">
                        {booking.note && (
                          <div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
                              Your Note
                            </p>

                            <p className="mt-1 text-sm leading-6 text-[#9CA3AF]">
                              {booking.note}
                            </p>
                          </div>
                        )}

                        {booking.adminNote && (
                          <div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#9CA3AF]">
                              Service Team Note
                            </p>

                            <p className="mt-1 text-sm leading-6 text-[#9CA3AF]">
                              {booking.adminNote}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyServices;