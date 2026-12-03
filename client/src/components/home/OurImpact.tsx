import { Link } from "react-router-dom";
import {
  FiCpu,
  FiShield,
  FiZap,
  FiArrowRight,
  FiAward,
} from "react-icons/fi";

const impactPillars = [
  {
    icon: FiCpu,
    title: "Precision Engineering",
    description:
      "We design intelligent kitchen appliances with digital temperature controls, smart timer presets, and energy-efficient rapid-heating technology for consistent cooking.",
  },
  {
    icon: FiAward,
    title: "Chef-Grade Cookware",
    description:
      "Engineered with multi-clad tri-ply stainless steel and toxin-free ceramic surfaces for rapid, uniform heat distribution and lasting durability in high-heat cooking.",
  },
  {
    icon: FiShield,
    title: "Food Safety & Purity",
    description:
      "All our cookware, storage containers, and culinary tools use 100% BPA-free, food-grade materials that preserve the natural flavors and nutrients of your ingredients.",
  },
];

const OurImpact = () => {
  return (
    <section className="relative bg-[#0C0D0E] py-14 text-white sm:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E59819]">
            <FiZap className="h-3.5 w-3.5" />
            Culinary Innovation With Purpose
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            Our <span className="text-gold-pure">Philosophy</span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#9CA3AF] md:text-base">
            At Smart Kitchen, we believe cooking is an empowering ritual. We combine
            modern smart technology, chef-grade materials, and ergonomic design to
            make cooking healthy, flavorful meals accessible to every household.
          </p>
        </div>

        {/* Impact Pillars */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {impactPillars.map((pillar, idx) => {
            const Icon = pillar.icon;

            return (
              <div
                key={idx}
                className="group relative flex flex-col items-center rounded-2xl border border-white/[0.08] bg-[#131418]/90 p-6 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#E59819]/50 hover:shadow-[0_8px_25px_rgba(229,152,25,0.12)]"
              >
                <div className="mb-4 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#E59819]/15 text-[#E59819] transition-all duration-300 group-hover:bg-[#E59819] group-hover:text-black">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mb-2 text-base font-semibold text-white">
                  {pillar.title}
                </h3>

                <p className="text-xs leading-relaxed text-[#9CA3AF]">
                  {pillar.description}
                </p>

                <div className="mt-5 h-0.5 w-8 rounded-full bg-[#E59819] transition-all duration-300 group-hover:w-14" />
              </div>
            );
          })}
        </div>

        {/* Philosophy Callout Strip */}
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-white/10 bg-[#14151B]/85 p-6 text-white backdrop-blur-xl sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#E59819]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#E59819]/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl space-y-4 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E59819]">
              A Smarter Way to Cook
            </p>

            <blockquote className="font-display text-xl sm:text-2xl md:text-3xl font-medium leading-snug text-white">
              “Great cooking begins with the right tools —
              <span className="ml-1 italic text-gold-pure">
                combining smart technology, ergonomic design, and culinary precision.
              </span>
              ”
            </blockquote>

            <p className="mx-auto max-w-xl text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
              We are here to elevate your kitchen experience, making everyday cooking
              faster, safer, and infinitely more satisfying.
            </p>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E59819] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-lg shadow-[#E59819]/25 transition hover:bg-[#F5A623] hover:shadow-[0_0_20px_rgba(229,152,25,0.4)]"
              >
                <span>Discover Smart Kitchen</span>
                <FiArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurImpact;
