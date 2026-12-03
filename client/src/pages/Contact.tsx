import { useForm } from "react-hook-form";
import { FiLoader, FiMail, FiMapPin, FiPhone, FiSend, FiStar } from "react-icons/fi";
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
    <div className="min-h-screen bg-[#0C0D0E] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#0E0F13] py-14 sm:py-20 text-white">
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E59819]">
            <FiStar size={13} />
            Get In Touch
          </span>

          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl text-white">
            Contact <span className="text-gold-pure">Smart Kitchen</span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-xs font-light leading-relaxed text-[#9CA3AF] sm:text-sm md:text-base">
            Have a question about our smart appliances, cookware collections, order tracking, or warranty support?
            Send us a message and our culinary specialists will be delighted to assist you.
          </p>
        </div>

        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#E59819]/10 blur-3xl" />
        <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-[#E59819]/10 blur-3xl" />
      </section>

      {/* Main Content */}
      <section className="container mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[340px_1fr]">
          {/* Left Info Cards */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/85 p-5 backdrop-blur-xl">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                  <FiMapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Our Address
                  </h3>
                  <p className="mt-1 text-xs font-medium text-white sm:text-sm">
                    Bhubaneswar, Odisha, India
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/85 p-5 backdrop-blur-xl">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                  <FiPhone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Phone
                  </h3>
                  <p className="mt-1 text-xs font-medium text-white sm:text-sm">
                    +91 98765 43210
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/85 p-5 backdrop-blur-xl">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                  <FiMail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Email
                  </h3>
                  <p className="mt-1 text-xs font-medium text-white sm:text-sm">
                    hello@smartkitchen.in
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/90 p-6 backdrop-blur-xl sm:p-8">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Send Us a Message
            </h2>
            <p className="mt-1 text-xs text-[#9CA3AF]">
              Fill out the form below and we will get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Full Name *
                  </label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    type="text"
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                  />
                  {errors.name && (
                    <span className="mt-1 block text-xs text-red-400">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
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
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                  />
                  {errors.email && (
                    <span className="mt-1 block text-xs text-red-400">
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Phone Number
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder="Enter 10-digit phone"
                    className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Subject *
                  </label>
                  <input
                    {...register("subject", { required: "Subject is required" })}
                    type="text"
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                  />
                  {errors.subject && (
                    <span className="mt-1 block text-xs text-red-400">
                      {errors.subject.message}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
                  Message *
                </label>
                <textarea
                  rows={4}
                  {...register("message", { required: "Message is required" })}
                  placeholder="Write your query or message here..."
                  className="w-full rounded-xl border border-white/10 bg-[#181920] p-3 text-sm text-white outline-none transition focus:border-[#E59819] focus:ring-1 focus:ring-[#E59819]"
                />
                {errors.message && (
                  <span className="mt-1 block text-xs text-red-400">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E59819] px-7 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-lg shadow-[#E59819]/30 transition hover:bg-[#F5A623] hover:shadow-[0_0_20px_rgba(229,152,25,0.4)] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FiSend className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
