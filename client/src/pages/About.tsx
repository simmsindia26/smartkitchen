import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiEye,
  FiGift,
  FiGlobe,
  FiHeart,
  FiPackage,
  FiRefreshCw,
  FiUsers,
} from "react-icons/fi";

const AboutUs = () => {
  return (
    <div className="bg-[#FAFBF9] text-gray-800">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#315C43] py-24 text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
          <span className="inline-block rounded-full bg-emerald-800/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-emerald-200 uppercase mb-4">
            Who We Are
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            About Beyond Waste
          </h1>
          <p className="mt-6 text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto font-light leading-relaxed">
            A sustainability-driven initiative dedicated to transforming waste into
            meaningful, functional, and beautiful products.
          </p>
        </div>

        {/* Decorative ambient background glows */}
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-emerald-800/30 blur-2xl pointer-events-none" />
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-emerald-800/30 blur-2xl pointer-events-none" />
      </section>

      {/* Core Mission & Philosophy */}
      <section className="container mx-auto px-4 py-20 max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Where Creativity Meets Responsibility
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We believe that what is often considered waste can become a valuable
              resource when creativity, craftsmanship, and conscious thinking come
              together.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our work focuses on upcycling discarded materials, creating sustainable
              products, promoting responsible consumption, and encouraging people to
              look at waste differently. From handcrafted products and décor to
              sustainable gifting and customized solutions, we combine creativity
              with environmental responsibility.
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop"
              alt="Sustainable crafting and upcycled materials"
              className="rounded-3xl shadow-xl object-cover h-[420px] w-full"
            />
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-white p-6 shadow-lg border border-gray-100 max-w-xs hidden sm:block">
              <p className="text-sm font-bold text-gray-900">
                Crafted with Care
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Bridging design innovation and environmental mindfulness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer / Work Focus */}
      <section className="bg-emerald-900/5 py-20 border-y border-emerald-900/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              What We Do
            </h2>
            <p className="mt-3 text-gray-600">
              Merging artistic craftsmanship with eco-conscious practices across
              multiple disciplines.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-[#315C43]">
                <FiRefreshCw className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900">
                Upcycling
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Transforming everyday discarded materials into high-utility,
                aesthetic items.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-[#315C43]">
                <FiPackage className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900">
                Handcrafted Décor
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Uniquely crafted interior and lifestyle products built for longevity.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-[#315C43]">
                <FiGift className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900">
                Eco-Gifting
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Thoughtful, sustainable gifting options tailored for individuals and
                corporates.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-[#315C43]">
                <FiGlobe className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900">
                Custom Solutions
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Tailored circular designs built to meet specific community and client
                needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* People & Ecosystem Section */}
      <section className="container mx-auto px-4 py-20 max-w-5xl">
        <div className="rounded-3xl bg-white p-8 md:p-12 shadow-sm border border-gray-100 grid gap-8 md:grid-cols-[1fr_2fr] items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43] mx-auto md:mx-0">
            <FiUsers className="h-10 w-10" />
          </div>

          <div className="space-y-4 text-center md:text-left">
            <h2
              className="text-2xl md:text-3xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Powered by People & Community
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Beyond Waste is also about people. We believe sustainability becomes
              stronger when local artisans, communities, businesses, and consumers come
              together. By supporting handmade craftsmanship and creating
              opportunities around sustainable practices, we aim to build a circular and
              responsible ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="bg-emerald-50/60 py-20 border-t border-emerald-100 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#315C43] text-white mb-6">
            <FiEye className="h-7 w-7" />
          </div>
          <span className="block text-sm uppercase tracking-widest text-[#315C43] font-bold mb-2">
            Our Vision
          </span>
          <h2
            className="text-3xl md:text-5xl font-bold text-gray-900 italic max-w-3xl mx-auto leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            “To go beyond waste and create a future where sustainability becomes a way of life.”
          </h2>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-[#315C43] px-8 py-4 font-semibold text-white transition hover:bg-[#264937]"
            >
              Browse Products
              <FiArrowRight />
            </Link>
            <Link
              to="/ourstory"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-[#315C43] border border-[#315C43] transition hover:bg-emerald-50"
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;