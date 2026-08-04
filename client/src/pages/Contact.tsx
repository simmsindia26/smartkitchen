import { useForm } from "react-hook-form";
import { FiLoader, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../services/api";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    try {
      await api.post("/contact", data);
      toast.success("Message sent successfully!");
      reset();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Failed to send message. Please try again."
      );
    }
  };

  return (
    <div className="bg-[#FAFBF9] min-h-screen text-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#315C43] py-24 text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
          <span className="inline-block rounded-full bg-emerald-800/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-emerald-200 uppercase mb-4">
            Get In Touch
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Contact Us
          </h1>
          <p className="mt-6 text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto font-light leading-relaxed">
            We'd love to hear from you. Whether you have a question, feedback, or a business inquiry, we're here to help.
          </p>
        </div>

        {/* Soft Background Glows */}
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-emerald-800/30 blur-2xl pointer-events-none" />
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-emerald-800/30 blur-2xl pointer-events-none" />
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-20 max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[380px_1fr]">
          {/* Left Info Cards */}
          <div className="space-y-6">
            {/* Address */}
            <a
              href="https://maps.google.com/?q=Bhubaneswar,Odisha,India"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:shadow-md hover:border-emerald-200 group"
            >
              <div className="flex gap-5 items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43] transition group-hover:bg-[#315C43] group-hover:text-white">
                  <FiMapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Address</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    Bhubaneswar, <br />
                    Odisha, India
                  </p>
                </div>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+910000000000"
              className="block rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:shadow-md hover:border-emerald-200 group"
            >
              <div className="flex gap-5 items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43] transition group-hover:bg-[#315C43] group-hover:text-white">
                  <FiPhone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Phone</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    +91 XXXXX XXXXX
                  </p>
                </div>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:hello@beyondwaste.in"
              className="block rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:shadow-md hover:border-emerald-200 group"
            >
              <div className="flex gap-5 items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43] transition group-hover:bg-[#315C43] group-hover:text-white">
                  <FiMail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Email</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    hello@beyondwaste.in
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Form */}
          <div className="rounded-3xl bg-white p-8 md:p-12 shadow-sm border border-gray-100">
            <h2
              className="text-3xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Send a Message
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Fill out the form below and our team will get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-2">
                    Full Name *
                  </label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    type="text"
                    placeholder="Jane Doe"
                    className={`w-full rounded-xl border p-4 text-sm outline-none transition focus:ring-2 ${
                      errors.name
                        ? "border-red-400 focus:ring-red-200"
                        : "border-gray-200 focus:border-[#315C43] focus:ring-emerald-100"
                    }`}
                  />
                  {errors.name && (
                    <span className="mt-1 block text-xs text-red-500">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-2">
                    Phone Number
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-gray-200 p-4 text-sm outline-none transition focus:border-[#315C43] focus:ring-2 focus:ring-emerald-100"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-600 mb-2">
                  Email Address *
                </label>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  type="email"
                  placeholder="janedoe@example.com"
                  className={`w-full rounded-xl border p-4 text-sm outline-none transition focus:ring-2 ${
                    errors.email
                      ? "border-red-400 focus:ring-red-200"
                      : "border-gray-200 focus:border-[#315C43] focus:ring-emerald-100"
                  }`}
                />
                {errors.email && (
                  <span className="mt-1 block text-xs text-red-500">
                    {errors.email.message}
                  </span>
                )}
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-600 mb-2">
                  Subject *
                </label>
                <input
                  {...register("subject", { required: "Subject is required" })}
                  type="text"
                  placeholder="How can we help you?"
                  className={`w-full rounded-xl border p-4 text-sm outline-none transition focus:ring-2 ${
                    errors.subject
                      ? "border-red-400 focus:ring-red-200"
                      : "border-gray-200 focus:border-[#315C43] focus:ring-emerald-100"
                  }`}
                />
                {errors.subject && (
                  <span className="mt-1 block text-xs text-red-500">
                    {errors.subject.message}
                  </span>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-600 mb-2">
                  Message *
                </label>
                <textarea
                  rows={5}
                  {...register("message", { required: "Message is required" })}
                  placeholder="Write your query or message here..."
                  className={`w-full rounded-xl border p-4 text-sm outline-none transition focus:ring-2 ${
                    errors.message
                      ? "border-red-400 focus:ring-red-200"
                      : "border-gray-200 focus:border-[#315C43] focus:ring-emerald-100"
                  }`}
                />
                {errors.message && (
                  <span className="mt-1 block text-xs text-red-500">
                    {errors.message.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#315C43] px-8 py-4 font-semibold text-white transition hover:bg-[#274835] disabled:opacity-70 disabled:cursor-not-allowed shadow-md"
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="animate-spin h-5 w-5" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FiSend className="h-5 w-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Embedded Map Section */}
      <section className="container mx-auto px-4 pb-20 max-w-6xl">
        <div className="overflow-hidden rounded-3xl shadow-sm border border-gray-100">
          <iframe
            title="Beyond Waste Location"
            src="https://www.google.com/maps?q=Bhubaneswar,Odisha&output=embed"
            className="h-[400px] w-full border-0"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
};

export default Contact;