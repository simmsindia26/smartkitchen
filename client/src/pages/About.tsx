import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiEye,
  FiHeart,
  FiGlobe,
  FiPackage,
  FiSun,
  FiUsers,
  FiBookOpen,
} from "react-icons/fi";

const AboutUs = () => {
  return (
    <div className="bg-[#FFFDF5] text-[#294536]">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#294536] py-24 text-white">
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#D8E2C9]">
            <FiSun className="h-3.5 w-3.5 text-[#C6A548]" />
            Who We Are
          </span>

          <h1
            className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            About WellDigit
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#DDE4D5] md:text-xl">
            A wellness destination inspired by Ayurveda, nature, and the belief
            that meaningful wellbeing begins with the choices we make every
            day.
          </p>
        </div>

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#6C7E32]/20 blur-3xl" />

        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#C6A548]/10 blur-3xl" />

        <div className="pointer-events-none absolute left-[15%] top-20 h-2 w-2 rounded-full bg-[#C6A548]" />
        <div className="pointer-events-none absolute right-[18%] bottom-20 h-1.5 w-1.5 rounded-full bg-[#D8C77A]" />
      </section>

      {/* =========================================================
          OUR STORY / PHILOSOPHY
      ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E2D5] bg-[#F5F8EA] px-4 py-1.5 text-xs font-semibold text-[#6C7E32]">
              <FiBookOpen className="h-3.5 w-3.5" />
              Our Philosophy
            </div>

            <h2
              className="text-3xl font-semibold leading-snug text-[#294536] md:text-4xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Bringing natural wisdom into modern wellness.
            </h2>

            <p className="leading-relaxed text-[#737A70]">
              At WellDigit, we believe wellness does not need to be complicated.
              It can begin with simple, thoughtful choices that bring us closer
              to nature and more connected with ourselves.
            </p>

            <p className="leading-relaxed text-[#737A70]">
              Inspired by Ayurveda and holistic approaches to wellbeing,
              WellDigit brings together thoughtfully selected wellness products,
              knowledge, and experiences designed to fit naturally into modern
              lifestyles.
            </p>

            <p className="leading-relaxed text-[#737A70]">
              Our aim is to create a space where discovering natural wellness
              feels simple, approachable, and meaningful — whether you are
              beginning your journey or looking for better ways to support your
              everyday routine.
            </p>

            {/* Quote */}
            <div className="rounded-2xl border-l-4 border-[#C6A548] bg-[#F5F8EA] p-5">
              <p className="text-sm font-medium italic leading-relaxed text-[#294536]">
                “Wellness begins with the little choices we make every day.”
              </p>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="overflow-hidden rounded-[32px] border border-[#E4E2D5] bg-[#F5F8EA]">
              <img
                src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=1000&auto=format&fit=crop"
                alt="Natural wellness and mindful living"
                className="h-[430px] w-full object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-5 hidden max-w-xs rounded-2xl border border-[#E4E2D5] bg-white p-6 shadow-lg sm:block">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32]">
                <FiHeart className="h-5 w-5" />
              </div>

              <p className="mt-4 text-sm font-semibold text-[#294536]">
                Wellness with Intention
              </p>

              <p className="mt-1 text-xs leading-relaxed text-[#858B7E]">
                Thoughtful products and ideas for a more natural way of living.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          WHAT WE STAND FOR
      ========================================================= */}
      <section className="border-y border-[#E4E2D5] bg-[#F5F8EA] py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6C7E32]">
              <FiSun className="h-3.5 w-3.5" />
              What We Believe In
            </div>

            <h2
              className="text-3xl font-semibold text-[#294536] md:text-4xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              A More Thoughtful Approach to Wellness
            </h2>

            <p className="mt-4 leading-relaxed text-[#737A70]">
              Our philosophy brings together natural inspiration, timeless
              wisdom, and modern convenience.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {/* Ayurveda */}
            <div className="group rounded-2xl border border-[#E4E2D5] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A548]/60 hover:shadow-lg hover:shadow-[#294536]/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32] transition-all duration-300 group-hover:bg-[#294536] group-hover:text-white">
                <FiSun className="h-6 w-6" />
              </div>

              <h3
                className="mt-6 text-xl font-semibold text-[#294536]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Ayurvedic Wisdom
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#737A70]">
                Inspired by the timeless principles of Ayurveda and its holistic
                perspective on balance and wellbeing.
              </p>
            </div>

            {/* Natural Wellness */}
            <div className="group rounded-2xl border border-[#E4E2D5] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A548]/60 hover:shadow-lg hover:shadow-[#294536]/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32] transition-all duration-300 group-hover:bg-[#294536] group-hover:text-white">
                <FiHeart className="h-6 w-6" />
              </div>

              <h3
                className="mt-6 text-xl font-semibold text-[#294536]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Natural Wellness
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#737A70]">
                Encouraging simple and mindful ways to bring natural wellbeing
                into everyday routines.
              </p>
            </div>

            {/* Thoughtful Products */}
            <div className="group rounded-2xl border border-[#E4E2D5] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A548]/60 hover:shadow-lg hover:shadow-[#294536]/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32] transition-all duration-300 group-hover:bg-[#294536] group-hover:text-white">
                <FiPackage className="h-6 w-6" />
              </div>

              <h3
                className="mt-6 text-xl font-semibold text-[#294536]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Thoughtful Products
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#737A70]">
                Curating wellness essentials that are practical, purposeful, and
                easy to incorporate into modern life.
              </p>
            </div>

            {/* Conscious Living */}
            <div className="group rounded-2xl border border-[#E4E2D5] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A548]/60 hover:shadow-lg hover:shadow-[#294536]/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F8EA] text-[#6C7E32] transition-all duration-300 group-hover:bg-[#294536] group-hover:text-white">
                <FiGlobe className="h-6 w-6" />
              </div>

              <h3
                className="mt-6 text-xl font-semibold text-[#294536]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Conscious Living
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#737A70]">
                Helping people make more intentional choices for themselves,
                their routines, and their relationship with nature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          COMMUNITY
      ========================================================= */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid items-center gap-8 rounded-[28px] border border-[#E4E2D5] bg-white p-8 shadow-sm md:grid-cols-[1fr_3fr] md:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F5F8EA] text-[#6C7E32] md:mx-0">
            <FiUsers className="h-10 w-10" />
          </div>

          <div className="space-y-4 text-center md:text-left">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C7E32]">
              More Than a Store
            </span>

            <h2
              className="text-2xl font-semibold text-[#294536] md:text-3xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Building a Community Around Wellbeing
            </h2>

            <p className="leading-relaxed text-[#737A70]">
              WellDigit is more than a place to discover wellness products. We
              want to build a community where people can learn, explore, and
              share ideas around natural and mindful living.
            </p>

            <p className="leading-relaxed text-[#737A70]">
              Through our products, journal, events, and wellness resources, we
              hope to make the journey toward a more balanced lifestyle feel
              approachable and inspiring.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          OUR VISION
      ========================================================= */}
      <section className="border-t border-[#E4E2D5] bg-[#F5F8EA] py-20 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#294536] text-white">
            <FiEye className="h-7 w-7" />
          </div>

          <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.18em] text-[#6C7E32]">
            Our Vision
          </span>

          <h2
            className="mx-auto max-w-3xl text-3xl font-semibold leading-tight text-[#294536] italic md:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            “To make natural wellness and mindful living a simple part of
            everyday life.”
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#737A70] md:text-base">
            We envision a world where people feel more connected to themselves,
            nature, and the choices they make every day.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-[#294536] px-8 py-4 font-semibold text-white transition-all hover:bg-[#20382B]"
            >
              Explore Wellness
              <FiArrowRight />
            </Link>

            <Link
              to="/ourstory"
              className="inline-flex items-center gap-2 rounded-xl border border-[#294536] bg-white px-8 py-4 font-semibold text-[#294536] transition-all hover:bg-[#FFFDF5]"
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          FINAL BRAND STATEMENT
      ========================================================= */}
      <section className="bg-[#294536] px-4 py-12 text-center">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <FiSun className="h-6 w-6 text-[#C6A548]" />

          <p
            className="mt-4 text-xl text-[#FFFDF5] md:text-2xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Wellness begins with a conscious choice.
          </p>

          <p className="mt-2 text-sm text-[#C9D5C2]">
            Discover a more natural way to live with WellDigit.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
