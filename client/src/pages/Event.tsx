import { useForm } from "react-hook-form";
import {
  FiCheck,
  FiLoader,
  FiMail,
  FiMapPin,
  FiMessageCircle,
  FiPhone,
  FiSend,
  FiSun,
} from "react-icons/fi";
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
        error.response?.data?.message ||
          "Failed to send message. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#294536]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#294536] py-20 md:py-28">
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C6A548]/40 bg-[#C6A548]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E4D59B]">
            <FiSun className="h-4 w-4" />
            Get In Touch
          </span>

          <h1
            className="text-4xl font-semibold leading-tight text-white md:text-6xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            We’re Here to Help
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#DDE6D9] md:text-lg">
            Have a question about our products, wellness journey, or
            something else? Send us a message and the WellDigit team will be
            happy to help.
          </p>
        </div>

        {/* Decorative elements */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#6C7E32]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[#C6A548]/10 blur-3xl" />

        <div className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block">
          <div className="h-px w-24 bg-[#C6A548]/40" />
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-14">
          {/* Contact Information */}
          <div>
            <div className="mb-7">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6C7E32]">
                Contact Information
              </span>

              <h2
                className="mt-3 text-3xl font-semibold text-[#294536] md:text-4xl"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Let’s start a conversation.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#737A70]">
                Whether you need help choosing a product or simply want to
                share your thoughts, we’d love to hear from you.
              </p>
            </div>

            <div className="space-y-4">
              {/* Address */}
              <a
                href="https://maps.google.com/?q=Bhubaneswar,Odisha,India"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-[#E4E2D5] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A548]/50 hover:shadow-[0_12px_30px_rgba(41,69,54,0.06)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32] transition-colors group-hover:bg-[#294536] group-hover:text-white">
                    <FiMapPin className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#294536]">Address</h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#737A70]">
                      Bhubaneswar,
                      <br />
                      Odisha, India
                    </p>
                  </div>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+910000000000"
                className="group block rounded-2xl border border-[#E4E2D5] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A548]/50 hover:shadow-[0_12px_30px_rgba(41,69,54,0.06)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32] transition-colors group-hover:bg-[#294536] group-hover:text-white">
                    <FiPhone className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#294536]">Phone</h3>
                    <p className="mt-1.5 text-sm text-[#737A70]">
                      +91 XXXXX XXXXX
                    </p>
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:hello@welldigit.in"
                className="group block rounded-2xl border border-[#E4E2D5] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A548]/50 hover:shadow-[0_12px_30px_rgba(41,69,54,0.06)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32] transition-colors group-hover:bg-[#294536] group-hover:text-white">
                    <FiMail className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-[#294536]">Email</h3>
                    <p className="mt-1.5 break-all text-sm text-[#737A70]">
                      hello@welldigit.in
                    </p>
                  </div>
                </div>
              </a>
            </div>

            {/* Wellness note */}
            <div className="mt-6 rounded-2xl border border-[#DCE4C8] bg-[#F5F8EA] p-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#C6A548]">
                  <FiSun className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#294536]">
                    Wellness with intention
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-[#737A70]">
                    Thoughtful questions deserve thoughtful answers. We’re
                    happy to guide you.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-[#E4E2D5] bg-white p-6 shadow-[0_15px_40px_rgba(41,69,54,0.05)] md:p-10">
            <div className="mb-8">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32]">
                <FiMessageCircle className="h-5 w-5" />
              </div>

              <h2
                className="text-3xl font-semibold text-[#294536]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Send a Message
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#7A806F]">
                Fill out the form and our team will get back to you as soon as
                possible.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
              noValidate
            >
              {/* Name + Phone */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                  >
                    Full Name <span className="text-[#C6A548]">*</span>
                  </label>

                  <input
                    id="name"
                    {...register("name", {
                      required: "Name is required",
                    })}
                    type="text"
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-[#FFFDF5] px-4 py-3.5 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                      errors.name
                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                    }`}
                  />

                  {errors.name && (
                    <span className="mt-1.5 block text-xs text-red-500">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    {...register("phone")}
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-[#E4E2D5] bg-[#FFFDF5] px-4 py-3.5 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                >
                  Email Address <span className="text-[#C6A548]">*</span>
                </label>

                <input
                  id="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  type="email"
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border bg-[#FFFDF5] px-4 py-3.5 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                    errors.email
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  }`}
                />

                {errors.email && (
                  <span className="mt-1.5 block text-xs text-red-500">
                    {errors.email.message}
                  </span>
                )}
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                >
                  Subject <span className="text-[#C6A548]">*</span>
                </label>

                <input
                  id="subject"
                  {...register("subject", {
                    required: "Subject is required",
                  })}
                  type="text"
                  placeholder="How can we help you?"
                  className={`w-full rounded-xl border bg-[#FFFDF5] px-4 py-3.5 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                    errors.subject
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  }`}
                />

                {errors.subject && (
                  <span className="mt-1.5 block text-xs text-red-500">
                    {errors.subject.message}
                  </span>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                >
                  Message <span className="text-[#C6A548]">*</span>
                </label>

                <textarea
                  id="message"
                  rows={6}
                  {...register("message", {
                    required: "Message is required",
                  })}
                  placeholder="Write your query or message here..."
                  className={`w-full resize-none rounded-xl border bg-[#FFFDF5] px-4 py-3.5 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                    errors.message
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  }`}
                />

                {errors.message && (
                  <span className="mt-1.5 block text-xs text-red-500">
                    {errors.message.message}
                  </span>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#294536] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1F372A] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="h-5 w-5 animate-spin" />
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

            {/* Form reassurance */}
            <div className="mt-8 flex items-center gap-3 border-t border-[#E8E7DC] pt-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F8EA] text-[#6C7E32]">
                <FiCheck className="h-4 w-4" />
              </div>

              <p className="text-xs leading-5 text-[#7A806F]">
                Your information is used only to respond to your enquiry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="mb-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6C7E32]">
            Find Us
          </span>

          <h2
            className="mt-2 text-3xl font-semibold text-[#294536]"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Visit WellDigit
          </h2>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#E4E2D5] bg-white shadow-sm">
          <iframe
            title="WellDigit Location"
            src="https://www.google.com/maps?q=Bhubaneswar,Odisha&output=embed"
            className="h-[350px] w-full border-0 md:h-[420px]"
            loading="lazy"
          />
        </div>
      </section>

      {/* Bottom Brand Message */}
      <section className="border-t border-[#E4E2D5] bg-[#F5F8EA]">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <FiSun className="mx-auto h-7 w-7 text-[#C6A548]" />

          <h2
            className="mt-4 text-2xl font-semibold text-[#294536] md:text-3xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Wellness begins with a conversation.
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#737A70]">
            Connect with WellDigit and discover a more thoughtful approach to
            natural wellbeing.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
