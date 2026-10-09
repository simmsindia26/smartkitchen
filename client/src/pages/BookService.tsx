import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Loader2,
  MapPin,
  Phone,
  User,
  Mail,
  Wrench,
  ArrowLeft,
  ArrowRight,
  IndianRupee,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

import api from "../services/api";

const SERVICES = [
  "Waste Collection",
  "Waste Management",
  "Home Waste Pickup",
  "Commercial Waste Collection",
  "Recycling Service",
  "E-Waste Collection",
  "Other",
];

const TIME_SLOTS = [
  "08:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM",
];

const BookService = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState<{
    bookingCode: string;
    paymentCode: string;
    amount: number;
  } | null>(null);

  const [form, setForm] = useState({
    service: "",
    customerName: "",
    phone: "",
    email: "",
    address: "",
    preferredDate: "",
    preferredTime: "",
    amount: "",
    note: "",
    paymentMethod: "MANUAL",
  });

  const updateField = (
    field: string,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const submitBooking = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!form.service) {
      toast.error("Please select a service.");
      return;
    }

    if (!form.customerName.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    if (!form.phone.trim()) {
      toast.error("Please enter your phone number.");
      return;
    }

    if (!form.address.trim()) {
      toast.error("Please enter your address.");
      return;
    }

    if (!form.preferredDate) {
      toast.error("Please select a preferred date.");
      return;
    }

    if (!form.preferredTime) {
      toast.error("Please select a preferred time.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        "/service-bookings",
        {
          service: form.service,
          customerName: form.customerName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          address: form.address.trim(),
          preferredDate: form.preferredDate,
          preferredTime: form.preferredTime,
          amount: Number(form.amount) || 0,
          note: form.note.trim(),
          paymentMethod: form.paymentMethod,
        }
      );

      const data = response.data?.data;

      if (!data?.bookingId) {
        throw new Error("Booking could not be created.");
      }

      setSuccess({
        bookingCode: data.bookingCode,
        paymentCode: data.paymentCode,
        amount: Number(data.amount) || 0,
      });

      toast.success("Service booked successfully.");
    } catch (error: any) {
      console.error("Service booking error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to book service."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     SUCCESS STATE
  ============================================================ */

  if (success) {
    return (
      <div className="min-h-screen bg-[#FFFDF5] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          {/* Decorative top */}
          <div className="mb-6 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F8EA] text-[#6C7E32]">
              <Leaf size={25} />
            </div>
          </div>

          <div
            className="
              overflow-hidden
              rounded-3xl
              border border-[#E4E2D5]
              bg-white
              shadow-[0_20px_70px_rgba(41,69,54,0.08)]
            "
          >
            {/* Success header */}
            <div className="border-b border-[#E8E7DC] bg-[#F5F8EA]/70 px-6 py-10 text-center sm:px-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#294536] text-white shadow-[0_10px_30px_rgba(41,69,54,0.18)]">
                <CheckCircle2 size={32} />
              </div>

              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6C7E32]">
                Booking Confirmed
              </p>

              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#294536] sm:text-4xl">
                Service Booked
              </h1>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#737A70]">
                Your service request has been successfully
                submitted. Our team will review and confirm
                your booking shortly.
              </p>
            </div>

            {/* References */}
            <div className="space-y-4 px-6 py-7 sm:px-10">
              <div className="rounded-2xl border border-[#E4E2D5] bg-[#FFFDF5] p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#858B7E]">
                    Booking Reference
                  </p>

                  <span className="rounded-full bg-[#F5F8EA] px-2.5 py-1 text-[9px] font-semibold text-[#6C7E32]">
                    BOOKING
                  </span>
                </div>

                <p className="mt-2 break-all font-display text-xl font-semibold text-[#294536] sm:text-2xl">
                  {success.bookingCode}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E4E2D5] bg-[#FFFDF5] p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#858B7E]">
                    Payment Reference
                  </p>

                  <span className="rounded-full bg-[#F8F3DF] px-2.5 py-1 text-[9px] font-semibold text-[#9B7B20]">
                    PAYMENT
                  </span>
                </div>

                <p className="mt-2 break-all font-display text-xl font-semibold text-[#294536] sm:text-2xl">
                  {success.paymentCode}
                </p>
              </div>

              {success.amount > 0 && (
                <div className="rounded-2xl bg-[#294536] p-5 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">
                    Estimated Amount
                  </p>

                  <div className="mt-1 flex items-center gap-1">
                    <IndianRupee size={20} />

                    <span className="font-display text-3xl font-semibold">
                      {success.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate("/orders")}
                  className="
                    flex flex-1 items-center justify-center gap-2
                    rounded-xl
                    bg-[#294536]
                    px-5 py-3.5
                    text-sm font-semibold
                    text-white
                    shadow-[0_8px_25px_rgba(41,69,54,0.16)]
                    transition
                    hover:-translate-y-0.5
                    hover:bg-[#20392B]
                  "
                >
                  My Bookings
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => setSuccess(null)}
                  className="
                    flex flex-1 items-center justify-center gap-2
                    rounded-xl
                    border border-[#DCDDCF]
                    bg-white
                    px-5 py-3.5
                    text-sm font-semibold
                    text-[#294536]
                    transition
                    hover:bg-[#F5F8EA]
                  "
                >
                  Book Another
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ============================================================
     MAIN BOOKING PAGE
  ============================================================ */

  return (
    <div className="min-h-screen bg-[#FFFDF5] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Back */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="
            mb-6
            inline-flex items-center gap-2
            text-xs font-semibold
            text-[#737A70]
            transition
            hover:text-[#294536]
          "
        >
          <ArrowLeft size={15} />
          Back
        </button>

        {/* ======================================================
            PAGE HEADER
        ====================================================== */}

        <div className="mb-8">
          <div
            className="
              mb-4 inline-flex items-center gap-2
              rounded-full
              border border-[#DDE5CE]
              bg-[#F5F8EA]
              px-3.5 py-1.5
              text-[10px]
              font-bold
              uppercase
              tracking-[0.16em]
              text-[#6C7E32]
            "
          >
            <Wrench size={13} />
            Service Booking
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#294536] sm:text-4xl md:text-5xl">
            Book a Service
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#737A70] sm:text-base">
            Tell us what service you need and choose a
            convenient date and time for your booking.
          </p>
        </div>

        {/* ======================================================
            FORM
        ====================================================== */}

        <form
          onSubmit={submitBooking}
          className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]"
        >
          {/* ====================================================
              LEFT COLUMN
          ==================================================== */}

          <div className="space-y-6">
            {/* SERVICE DETAILS */}
            <section
              className="
                rounded-2xl
                border border-[#E4E2D5]
                bg-white
                p-5
                shadow-[0_10px_40px_rgba(41,69,54,0.04)]
                sm:p-7
              "
            >
              <div className="mb-6 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32]">
                  <Leaf size={19} />
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold text-[#294536]">
                    Service Details
                  </h2>

                  <p className="mt-1 text-xs text-[#858B7E]">
                    Select the service you would like to book.
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-xs font-semibold text-[#596052]"
                >
                  Select Service
                  <span className="ml-1 text-[#A35B45]">*</span>
                </label>

                <select
                  id="service"
                  value={form.service}
                  onChange={(e) =>
                    updateField("service", e.target.value)
                  }
                  className="
                    h-12
                    w-full
                    rounded-xl
                    border border-[#E1E2D8]
                    bg-[#FFFDF5]
                    px-4
                    text-sm
                    text-[#294536]
                    outline-none
                    transition
                    focus:border-[#6C7E32]
                    focus:ring-4
                    focus:ring-[#6C7E32]/10
                  "
                >
                  <option value="">Select a service</option>

                  {SERVICES.map((service) => (
                    <option
                      key={service}
                      value={service}
                    >
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="amount"
                  className="mb-2 block text-xs font-semibold text-[#596052]"
                >
                  Estimated Amount
                </label>

                <div className="relative">
                  <IndianRupee
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B7E]"
                  />

                  <input
                    id="amount"
                    type="number"
                    min="0"
                    value={form.amount}
                    onChange={(e) =>
                      updateField("amount", e.target.value)
                    }
                    placeholder="Enter estimated amount"
                    className="
                      h-12
                      w-full
                      rounded-xl
                      border border-[#E1E2D8]
                      bg-[#FFFDF5]
                      pl-10 pr-4
                      text-sm
                      text-[#294536]
                      outline-none
                      transition
                      placeholder:text-[#A0A59B]
                      focus:border-[#6C7E32]
                      focus:ring-4
                      focus:ring-[#6C7E32]/10
                    "
                  />
                </div>
              </div>
            </section>

            {/* CUSTOMER DETAILS */}
            <section
              className="
                rounded-2xl
                border border-[#E4E2D5]
                bg-white
                p-5
                shadow-[0_10px_40px_rgba(41,69,54,0.04)]
                sm:p-7
              "
            >
              <div className="mb-6 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32]">
                  <User size={19} />
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold text-[#294536]">
                    Customer Details
                  </h2>

                  <p className="mt-1 text-xs text-[#858B7E]">
                    Tell us how we can reach you.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {/* NAME */}
                <div>
                  <label
                    htmlFor="customerName"
                    className="mb-2 block text-xs font-semibold text-[#596052]"
                  >
                    Full Name
                    <span className="ml-1 text-[#A35B45]">*</span>
                  </label>

                  <div className="relative">
                    <User
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B7E]"
                    />

                    <input
                      id="customerName"
                      type="text"
                      value={form.customerName}
                      onChange={(e) =>
                        updateField(
                          "customerName",
                          e.target.value
                        )
                      }
                      placeholder="Your name"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border border-[#E1E2D8]
                        bg-[#FFFDF5]
                        pl-11 pr-4
                        text-sm
                        text-[#294536]
                        outline-none
                        transition
                        placeholder:text-[#A0A59B]
                        focus:border-[#6C7E32]
                        focus:ring-4
                        focus:ring-[#6C7E32]/10
                      "
                    />
                  </div>
                </div>

                {/* PHONE */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-semibold text-[#596052]"
                  >
                    Phone
                    <span className="ml-1 text-[#A35B45]">*</span>
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B7E]"
                    />

                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        updateField(
                          "phone",
                          e.target.value
                        )
                      }
                      placeholder="Phone number"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border border-[#E1E2D8]
                        bg-[#FFFDF5]
                        pl-11 pr-4
                        text-sm
                        text-[#294536]
                        outline-none
                        transition
                        placeholder:text-[#A0A59B]
                        focus:border-[#6C7E32]
                        focus:ring-4
                        focus:ring-[#6C7E32]/10
                      "
                    />
                  </div>
                </div>

                {/* EMAIL */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold text-[#596052]"
                  >
                    Email
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B7E]"
                    />

                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        updateField(
                          "email",
                          e.target.value
                        )
                      }
                      placeholder="Email address"
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border border-[#E1E2D8]
                        bg-[#FFFDF5]
                        pl-11 pr-4
                        text-sm
                        text-[#294536]
                        outline-none
                        transition
                        placeholder:text-[#A0A59B]
                        focus:border-[#6C7E32]
                        focus:ring-4
                        focus:ring-[#6C7E32]/10
                      "
                    />
                  </div>
                </div>

                {/* ADDRESS */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="address"
                    className="mb-2 block text-xs font-semibold text-[#596052]"
                  >
                    Service Address
                    <span className="ml-1 text-[#A35B45]">*</span>
                  </label>

                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-4 top-4 text-[#858B7E]"
                    />

                    <textarea
                      id="address"
                      value={form.address}
                      onChange={(e) =>
                        updateField(
                          "address",
                          e.target.value
                        )
                      }
                      placeholder="Enter complete service address"
                      rows={4}
                      className="
                        w-full
                        resize-none
                        rounded-xl
                        border border-[#E1E2D8]
                        bg-[#FFFDF5]
                        px-4 py-3 pl-11
                        text-sm
                        leading-6
                        text-[#294536]
                        outline-none
                        transition
                        placeholder:text-[#A0A59B]
                        focus:border-[#6C7E32]
                        focus:ring-4
                        focus:ring-[#6C7E32]/10
                      "
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* SCHEDULE */}
            <section
              className="
                rounded-2xl
                border border-[#E4E2D5]
                bg-white
                p-5
                shadow-[0_10px_40px_rgba(41,69,54,0.04)]
                sm:p-7
              "
            >
              <div className="mb-6 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32]">
                  <CalendarDays size={19} />
                </div>

                <div>
                  <h2 className="font-display text-xl font-semibold text-[#294536]">
                    Schedule Service
                  </h2>

                  <p className="mt-1 text-xs text-[#858B7E]">
                    Choose your preferred date and time.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {/* DATE */}
                <div>
                  <label
                    htmlFor="preferredDate"
                    className="mb-2 block text-xs font-semibold text-[#596052]"
                  >
                    Preferred Date
                    <span className="ml-1 text-[#A35B45]">*</span>
                  </label>

                  <div className="relative">
                    <CalendarDays
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B7E]"
                    />

                    <input
                      id="preferredDate"
                      type="date"
                      min={
                        new Date()
                          .toISOString()
                          .split("T")[0]
                      }
                      value={form.preferredDate}
                      onChange={(e) =>
                        updateField(
                          "preferredDate",
                          e.target.value
                        )
                      }
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border border-[#E1E2D8]
                        bg-[#FFFDF5]
                        px-4 pl-11
                        text-sm
                        text-[#294536]
                        outline-none
                        transition
                        focus:border-[#6C7E32]
                        focus:ring-4
                        focus:ring-[#6C7E32]/10
                      "
                    />
                  </div>
                </div>

                {/* TIME */}
                <div>
                  <label
                    htmlFor="preferredTime"
                    className="mb-2 block text-xs font-semibold text-[#596052]"
                  >
                    Preferred Time
                    <span className="ml-1 text-[#A35B45]">*</span>
                  </label>

                  <div className="relative">
                    <Clock3
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B7E]"
                    />

                    <select
                      id="preferredTime"
                      value={form.preferredTime}
                      onChange={(e) =>
                        updateField(
                          "preferredTime",
                          e.target.value
                        )
                      }
                      className="
                        h-12
                        w-full
                        rounded-xl
                        border border-[#E1E2D8]
                        bg-[#FFFDF5]
                        pl-11 pr-4
                        text-sm
                        text-[#294536]
                        outline-none
                        transition
                        focus:border-[#6C7E32]
                        focus:ring-4
                        focus:ring-[#6C7E32]/10
                      "
                    >
                      <option value="">
                        Select time
                      </option>

                      {TIME_SLOTS.map((slot) => (
                        <option
                          key={slot}
                          value={slot}
                        >
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* NOTE */}
              <div className="mt-5">
                <label
                  htmlFor="note"
                  className="mb-2 block text-xs font-semibold text-[#596052]"
                >
                  Additional Note
                </label>

                <textarea
                  id="note"
                  value={form.note}
                  onChange={(e) =>
                    updateField("note", e.target.value)
                  }
                  placeholder="Anything we should know?"
                  rows={4}
                  className="
                    w-full
                    resize-none
                    rounded-xl
                    border border-[#E1E2D8]
                    bg-[#FFFDF5]
                    px-4 py-3
                    text-sm
                    leading-6
                    text-[#294536]
                    outline-none
                    transition
                    placeholder:text-[#A0A59B]
                    focus:border-[#6C7E32]
                    focus:ring-4
                    focus:ring-[#6C7E32]/10
                  "
                />
              </div>
            </section>
          </div>

          {/* ====================================================
              RIGHT COLUMN
          ==================================================== */}

          <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {/* BOOKING SUMMARY */}
            <section
              className="
                overflow-hidden
                rounded-2xl
                border border-[#E4E2D5]
                bg-white
                shadow-[0_10px_40px_rgba(41,69,54,0.05)]
              "
            >
              <div className="border-b border-[#E8E7DC] bg-[#F5F8EA]/65 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#294536] text-white">
                    <CheckCircle2 size={17} />
                  </div>

                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#294536]">
                      Booking Summary
                    </h2>

                    <p className="text-[10px] text-[#858B7E]">
                      Review your request
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-5">
                {/* Service */}
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs text-[#858B7E]">
                    Service
                  </span>

                  <span className="max-w-[190px] text-right text-xs font-semibold text-[#294536]">
                    {form.service || "Not selected"}
                  </span>
                </div>

                {/* Date */}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-[#858B7E]">
                    Date
                  </span>

                  <span className="text-right text-xs font-semibold text-[#294536]">
                    {form.preferredDate || "Not selected"}
                  </span>
                </div>

                {/* Time */}
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs text-[#858B7E]">
                    Time
                  </span>

                  <span className="max-w-[180px] text-right text-xs font-semibold text-[#294536]">
                    {form.preferredTime || "Not selected"}
                  </span>
                </div>

                <div className="border-t border-[#E8E7DC] pt-4">
                  <div className="flex items-end justify-between gap-4">
                    <span className="text-sm font-semibold text-[#294536]">
                      Amount
                    </span>

                    <div className="flex items-center gap-0.5 font-display text-2xl font-semibold text-[#6C7E32]">
                      <IndianRupee size={18} />

                      {Number(
                        form.amount || 0
                      ).toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* PAYMENT */}
            <section
              className="
                rounded-2xl
                bg-[#294536]
                p-5
                text-white
                shadow-[0_12px_40px_rgba(41,69,54,0.12)]
              "
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                  <IndianRupee size={17} />
                </div>

                <h2 className="font-display text-lg font-semibold">
                  Payment
                </h2>
              </div>

              <p className="mt-3 text-xs leading-5 text-white/65">
                Payment will be handled manually after your
                booking has been reviewed and confirmed.
              </p>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/45">
                  Payment Method
                </p>

                <p className="mt-1 text-sm font-semibold">
                  Manual / UPI
                </p>
              </div>
            </section>

            {/* TRUST */}
            <div
              className="
                rounded-2xl
                border border-[#E4E2D5]
                bg-[#F5F8EA]/70
                p-4
              "
            >
              <div className="flex gap-3">
                <ShieldCheck
                  size={18}
                  className="mt-0.5 shrink-0 text-[#6C7E32]"
                />

                <div>
                  <p className="text-xs font-semibold text-[#294536]">
                    Your request is secure
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-[#737A70]">
                    Our team will confirm your service,
                    schedule and payment details with you.
                  </p>
                </div>
              </div>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="
                flex w-full
                items-center justify-center gap-2
                rounded-xl
                bg-[#6C7E32]
                px-6 py-4
                text-sm
                font-semibold
                text-white
                shadow-[0_10px_28px_rgba(108,126,50,0.20)]
                transition-all duration-200
                hover:-translate-y-0.5
                hover:bg-[#5D702B]
                disabled:cursor-not-allowed
                disabled:opacity-50
                disabled:hover:translate-y-0
              "
            >
              {loading ? (
                <>
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
                  Booking...
                </>
              ) : (
                <>
                  <Wrench size={18} />
                  Book Service
                </>
              )}
            </button>

            <p className="px-2 text-center text-[10px] leading-5 text-[#858B7E]">
              Your booking will initially be marked as
              pending. Our team will confirm the service
              and payment.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookService;