import { Link as RouterLink } from "react-router-dom";
import {
  FiArrowRight,
  FiHeart,
  FiLayers,
  FiRefreshCw,
  FiUsers,
} from "react-icons/fi";

const OurStory = () => {
  return (
    <div className="bg-[#FAFBF9] text-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#315C43] py-24 text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
          <span className="inline-block rounded-full bg-emerald-800/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-emerald-200 uppercase mb-4">
            Our Journey & Purpose
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Our Story
          </h1>
          <p className="mt-6 text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto font-light">
            Every meaningful journey begins with a simple question:{" "}
            <span className="italic font-medium">
              “What if waste could become something valuable?”
            </span>
          </p>
        </div>

        {/* Soft Background Decorative Glows */}
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-emerald-800/30 blur-2xl pointer-events-none" />
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-emerald-800/30 blur-2xl pointer-events-none" />
      </section>

      {/* Narrative Section 1 - Looking at Waste Differently */}
      <section className="container mx-auto px-4 py-20 max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              A New Perspective on Discarded Materials
            </h2>
            <p className="text-gray-600 leading-relaxed">
              In a world where consumption is growing rapidly and enormous
              amounts of material are discarded every day, we began looking at
              waste from a different perspective. Instead of seeing discarded
              materials as the end of their journey, we saw an opportunity — an
              opportunity to create, innovate, and inspire.
            </p>
            <div className="border-l-4 border-[#315C43] pl-5 italic text-[#315C43] font-medium text-lg bg-emerald-50/60 py-4 rounded-r-xl">
              “Beyond Waste was born from this belief: waste is not always
              useless; sometimes, it simply needs a second chance.”
            </div>
            <p className="text-gray-600 leading-relaxed">
              What started with creativity and experimentation gradually
              evolved into a sustainability-focused initiative that brings
              together upcycling, handmade craftsmanship, responsible
              consumption, and community participation. We began exploring how
              everyday discarded materials could be transformed into products that
              are useful, attractive, and environmentally conscious.
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop"
              alt="Sustainable handmade craftsmanship"
              className="rounded-3xl shadow-xl object-cover h-[480px] w-full"
            />
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-lg border border-gray-100 max-w-xs hidden sm:block">
              <p className="text-sm font-bold text-gray-900">
                Crafting Second Chances
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Transforming discarded elements into everyday utility and art.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section - Simple Choices, Meaningful Change */}
      <section className="bg-emerald-900/5 py-20 border-y border-emerald-900/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Simplicity in Sustainability
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Our journey has been shaped by the belief that sustainability does
              not have to be complicated. Small choices — reusing a material,
              choosing a handmade product, reducing unnecessary consumption, or
              supporting local craftsmanship — can collectively create
              meaningful change.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-[#315C43]">
                <FiRefreshCw className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900">Upcycling</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Reclaiming discarded items and turning them into high-value
                functional pieces.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-[#315C43]">
                <FiHeart className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900">Handcrafted</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Combining traditional artisan skills with thoughtful design and
                care.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-[#315C43]">
                <FiLayers className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900">
                Diverse Scope
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Expanding across sustainable products, décor, gifting, and
                customized solutions.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-[#315C43]">
                <FiUsers className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900">Community</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Collaborating with artisans, organizations, and conscious
                consumers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mindset Shift Highlight */}
      <section className="container mx-auto px-4 py-20 max-w-4xl text-center">
        <h2
          className="text-3xl md:text-4xl font-bold text-gray-900"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Changing Mindsets Before Products
        </h2>

        <p className="mt-6 text-lg text-gray-600 leading-relaxed">
          But our story is not only about products. It is about changing
          mindsets. We want people to pause before throwing something away and
          ask:
        </p>

        <div className="my-8 inline-block rounded-3xl bg-white px-8 py-6 shadow-md border border-emerald-100">
          <span
            className="text-2xl md:text-3xl font-bold text-[#315C43]"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            “Can this become something more?”
          </span>
        </div>

        <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
          That thought is at the heart of everything we do. As we move forward,
          our goal is to take the idea of sustainability beyond individual
          products and into everyday life. We want to create a culture where
          creativity replaces wastefulness, responsible choices become natural,
          and discarded materials are given new possibilities.
        </p>
      </section>

      {/* Closing Callout Footer */}
      <section className="bg-[#315C43] text-white py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-emerald-200 font-semibold mb-3">
            Our Story Continues
          </p>
          <h3
            className="text-3xl md:text-4xl font-bold italic"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            “From waste to worth, from discarded to desired, and from awareness
            to action.”
          </h3>
          <p className="mt-4 text-emerald-100 font-light text-lg">
            And we are only getting started.
          </p>

          <div className="mt-8">
            <RouterLink
              to="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-[#315C43] transition hover:bg-emerald-50 hover:shadow-lg"
            >
              Explore Our Collection
              <FiArrowRight />
            </RouterLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStory;