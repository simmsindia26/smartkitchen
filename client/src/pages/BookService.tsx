import { useState } from "react";
import {
  Wrench,
  CheckCircle,
  ArrowRight,
  } from "lucide-react";
import { Link } from "react-router-dom";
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

const BookService = () => {
  // const navigate = useNavigate();

  const [form, setForm] = useState({
    service: "",
    customerName: "",
    phone: "",
    email: "",
    address: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [createdBooking, setCreatedBooking] = useState<any>(null);

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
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
      toast.error("Please enter your service address.");
      return;
    }
    if (!form.preferredDate) {
      toast.error("Please select a preferred date.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await api.post("/service-bookings", {
        service: form.service,
        customerName: form.customerName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        address: form.address.trim(),
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime || undefined,
        notes: form.notes.trim() || undefined,
      });

      const data = response.data?.data;
      setCreatedBooking(data);
      setSuccess(true);
      toast.success("Service booked successfully.");
    } catch (error: any) {
      console.error("Service booking error:", error);
      toast.error(
        error.response?.data?.message || "Unable to book service."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#0C0D0E] px-4 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-xl text-center">
          <div className="rounded-3xl border border-white/10 bg-[#14151B]/90 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E59819]/20 text-[#E59819] shadow-lg shadow-[#E59819]/20">
              <CheckCircle size={32} />
            </div>

            <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Service Booked Successfully
            </h1>

            <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
              Your service request has been received. Our team will review and contact you shortly.
            </p>

            {createdBooking?.bookingCode && (
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                  Booking Reference
                </span>
                <p className="mt-1 font-mono text-lg font-bold text-[#E59819]">
                  {createdBooking.bookingCode}
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/my-services"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#E59819] px-5 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-md shadow-[#E59819]/30 transition hover:bg-[#F5A623]"
              >
                <span>View My Bookings</span>
                <ArrowRight size={14} />
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSuccess(false);
                  setCreatedBooking(null);
                  setForm({
                    service: "",
                    customerName: "",
                    phone: "",
                    email: "",
                    address: "",
                    preferredDate: "",
                    preferredTime: "",
                    notes: "",
                  });
                }}
                className="flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#E59819]"
              >
                Book Another
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0C0D0E] text-white">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#0E0F13] py-14 sm:py-20">
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E59819]">
            <Wrench size={13} />
            Service Booking
          </div>

          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Book a <span className="text-gold-pure">Service</span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-[#9CA3AF] sm:text-sm md:text-base">
            Tell us what service you need and choose a convenient date and time for your pickup or consultation.
          </p>
        </div>
      </section>

      {/* Main Form */}
      <section className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* SERVICE SELECTION */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/90 p-5 sm:p-7 backdrop-blur-xl">
            <h2 className="font-display text-base sm:text-lg font-bold text-white">
              Service Details
            </h2>
            <p className="mt-0.5 text-xs text-[#9CA3AF]">
              Select the service you would like to book.
            </p>

            <div className="mt-4">
              <label htmlFor="service" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                Select Service <span className="text-red-400">*</span>
              </label>
              <select
                id="service"
                value={form.service}
                onChange={(e) => updateField("service", e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
              >
                <option value="">Select a service</option>
                {SERVICES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* SCHEDULE */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/90 p-5 sm:p-7 backdrop-blur-xl">
            <h2 className="font-display text-base sm:text-lg font-bold text-white">
              Schedule Service
            </h2>
            <p className="mt-0.5 text-xs text-[#9CA3AF]">
              Choose your preferred date and time.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="preferredDate" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                  Preferred Date <span className="text-red-400">*</span>
                </label>
                <input
                  id="preferredDate"
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) => updateField("preferredDate", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                />
              </div>

              <div>
                <label htmlFor="preferredTime" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                  Preferred Time Slot
                </label>
                <input
                  id="preferredTime"
                  type="text"
                  placeholder="e.g. 10:00 AM - 1:00 PM"
                  value={form.preferredTime}
                  onChange={(e) => updateField("preferredTime", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                />
              </div>
            </div>
          </div>

          {/* CONTACT & ADDRESS */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/90 p-5 sm:p-7 backdrop-blur-xl">
            <h2 className="font-display text-base sm:text-lg font-bold text-white">
              Contact & Address
            </h2>
            <p className="mt-0.5 text-xs text-[#9CA3AF]">
              Where should we provide the service?
            </p>

            <div className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="customerName" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    placeholder="Enter your name"
                    value={form.customerName}
                    onChange={(e) => updateField("customerName", e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Phone Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter email address (optional)"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                />
              </div>

              <div>
                <label htmlFor="address" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                  Service Address <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="address"
                  rows={3}
                  placeholder="Enter full address with landmark"
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                />
              </div>

              <div>
                <label htmlFor="notes" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                  Additional Instructions
                </label>
                <textarea
                  id="notes"
                  rows={2}
                  placeholder="Any specific requests or requirements..."
                  value={form.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E59819] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-black shadow-lg shadow-[#E59819]/30 transition hover:bg-[#F5A623] hover:shadow-[0_0_25px_rgba(229,152,25,0.5)] disabled:opacity-50"
          >
            <span>{submitting ? "Booking Service..." : "Confirm Service Booking"}</span>
            <ArrowRight size={15} />
          </button>
        </form>
      </section>
    </div>
  );
};

export default BookService;
