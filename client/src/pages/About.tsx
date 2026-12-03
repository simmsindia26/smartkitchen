import {
  FiCpu,
  FiAward,
  FiShield,
  FiZap,
  FiArrowRight,
  FiStar,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-[#0C0D0E] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#0E0F13] py-16 sm:py-24 text-white">
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#E59819]">
            <FiStar className="h-3.5 w-3.5" />
            Culinary Engineering & Innovation
          </span>

          <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl md:text-6xl text-white">
            About <span className="text-gold-pure">Smart Kitchen</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-xs sm:text-sm font-light leading-relaxed text-[#9CA3AF] md:text-base">
            A modern kitchen destination combining intelligent appliances, chef-grade
            cookware, and precision culinary tools engineered to transform home cooking.
          </p>
        </div>

        <div className="pointer-events-none absolute -bottom-20 left-1/4 h-72 w-72 rounded-full bg-[#E59819]/10 blur-3xl" />
      </section>

      {/* Main Story Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Text */}
          <div className="space-y-4 lg:col-span-7">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E59819]">
              <FiZap className="h-3 w-3" />
              Our Mission
            </div>

            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Engineering smart innovation into everyday cooking.
            </h2>

            <p className="text-xs sm:text-sm leading-relaxed text-[#9CA3AF]">
              At Smart Kitchen, we believe cooking delicious, nutritious food should
              never feel intimidating or time-consuming. With the right tools, anyone
              can cook with chef-level confidence and consistency.
            </p>

            <p className="text-xs sm:text-sm leading-relaxed text-[#9CA3AF]">
              We design and curate high-performance smart appliances, multi-layer
              tri-ply cookware, and precision accessories built to simplify meal prep,
              reduce cooking time, and preserve natural flavors and nutrients.
            </p>

            <p className="text-xs sm:text-sm leading-relaxed text-[#9CA3AF]">
              Whether you are preparing rapid weeknight family dinners, baking artisanal
              breads, or experimenting with sous-vide gourmet dishes, Smart Kitchen
              delivers the technology, ergonomic comfort, and durability you need.
            </p>

            <div className="my-5 rounded-2xl border-l-4 border-[#E59819] bg-[#14151B]/80 p-4 backdrop-blur-md">
              <p className="text-xs sm:text-sm font-medium italic leading-relaxed text-gray-200">
                “Great cooking is born at the intersection of quality ingredients,
                fine craftsmanship, and intelligent kitchen technology.”
              </p>
            </div>
          </div>

          {/* Right Image Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#131418]/90 p-3 backdrop-blur-xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop"
                alt="Modern Smart Kitchen cooking and appliances"
                className="h-72 sm:h-80 w-full rounded-2xl object-cover"
              />
              <div className="p-3 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-[#E59819]">
                  Smart Culinary Innovation
                </p>
                <p className="mt-0.5 text-[11px] text-[#9CA3AF]">
                  Bringing professional efficiency into modern home kitchens
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="border-t border-white/[0.08] bg-[#0E0F13] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E59819]">
              <FiAward className="h-3 w-3" />
              Core Pillars
            </span>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Built on Precision, Performance & Quality
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/85 p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#E59819]/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                <FiCpu size={18} />
              </div>
              <h3 className="mt-4 font-display text-sm sm:text-base font-semibold text-white">
                Smart Technology
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                Digital touch controls, intelligent temperature presets, and rapid
                induction heating for effortless precision.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/85 p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#E59819]/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                <FiAward size={18} />
              </div>
              <h3 className="mt-4 font-display text-sm sm:text-base font-semibold text-white">
                Chef-Grade Cookware
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                Forged from multi-clad stainless steel and durable non-toxic ceramic
                for superior heat distribution.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/85 p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#E59819]/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                <FiZap size={18} />
              </div>
              <h3 className="mt-4 font-display text-sm sm:text-base font-semibold text-white">
                Energy Efficient
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                Engineered to optimize thermal efficiency and reduce energy usage
                without compromising cooking power.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#131418]/85 p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#E59819]/50">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                <FiShield size={18} />
              </div>
              <h3 className="mt-4 font-display text-sm sm:text-base font-semibold text-white">
                100% Food Safety
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                Toxin-free, PFOA-free, and BPA-free certified materials that preserve
                the purity and wholesome nutrition of your meals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Callout */}
      <section className="mx-auto max-w-5xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-white/10 bg-[#14151B]/90 p-8 sm:p-12 backdrop-blur-xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E59819]">
            Our Vision
          </p>
          <h2 className="mt-3 font-display text-xl sm:text-2xl md:text-3xl font-medium text-white leading-relaxed">
            “To empower every home cook with smart, efficient, and inspiring kitchen tools that make cooking a joyous daily ritual.”
          </h2>
          <div className="mt-6">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E59819] px-7 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-lg shadow-[#E59819]/30 transition hover:bg-[#F5A623]"
            >
              <span>Explore Kitchen Products</span>
              <FiArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
