import { Link } from "react-router-dom";
import {
  FiSun,
  FiHeart,
  FiGlobe,
  FiArrowRight,
  FiFeather,
} from "react-icons/fi";

const impactPillars = [
  {
    icon: FiSun,
    title: "Rooted in Ayurveda",
    description:
      "We bring timeless Ayurvedic wisdom into everyday life through thoughtfully selected products inspired by natural ingredients, traditional practices, and mindful living.",
  },
  {
    icon: FiHeart,
    title: "Wellness with Purpose",
    description:
      "We believe true wellness begins with conscious choices. Our goal is to make natural and holistic wellbeing simple, practical, and meaningful for modern lifestyles.",
  },
  {
    icon: FiGlobe,
    title: "Conscious Living",
    description:
      "From natural wellness essentials to mindful lifestyle products, we encourage choices that support personal wellbeing while creating a more harmonious relationship with nature.",
  },
];

const OurImpact = () => {
  return (
    <section className="bg-[#FFFDF5] py-24 text-[#294536]">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E4E2D5] bg-[#F5F8EA] px-4 py-1.5 text-xs font-semibold text-[#6C7E32]">
            <FiFeather className="h-3.5 w-3.5" />
            Wellness With Intention
          </div>

          <h2
            className="text-4xl font-semibold tracking-tight text-[#294536] md:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Our Philosophy
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-[#737A70]">
            At WellDigit, we believe wellness is more than a routine — it is a
            way of living. We bring together the wisdom of Ayurveda, the
            goodness of nature, and thoughtful products to help make everyday
            wellbeing more conscious and accessible.
          </p>
        </div>

        {/* Impact Pillars */}
        <div className="mt-16 grid gap-7 md:grid-cols-3">
          {impactPillars.map((pillar, idx) => {
            const Icon = pillar.icon;

            return (
              <div
                key={idx}
                className="group relative flex flex-col items-center rounded-2xl border border-[#E8E7DC] bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C6A548]/50 hover:shadow-lg hover:shadow-[#294536]/5"
              >
                {/* Icon */}
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F5F8EA] text-[#6C7E32] transition-all duration-300 group-hover:bg-[#294536] group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="mb-3 text-xl font-semibold text-[#294536]">
                  {pillar.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#737A70]">
                  {pillar.description}
                </p>

                {/* Subtle accent */}
                <div className="mt-6 h-0.5 w-8 rounded-full bg-[#C6A548] transition-all duration-300 group-hover:w-14" />
              </div>
            );
          })}
        </div>

        {/* Philosophy Callout */}
        <div className="relative mt-16 overflow-hidden rounded-[32px] bg-[#294536] p-8 text-white md:p-14">
          {/* Background accents */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#6C7E32]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#C6A548]/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-4xl space-y-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A548] md:text-sm">
              A More Mindful Way of Living
            </p>

            <blockquote
              className="text-2xl font-normal leading-snug text-[#FFFDF5] md:text-4xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              “Wellness begins with the choices we make every day —
              <span className="ml-1 italic text-[#D8C77A]">
                choosing nature, balance, and a little more intention.
              </span>
              ”
            </blockquote>

            <p className="mx-auto max-w-2xl pt-2 text-sm leading-relaxed text-[#DDE4D5] md:text-base">
              We are here to make the journey toward natural wellness simpler,
              more thoughtful, and easier to bring into everyday life.
            </p>

            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FFFDF5] px-8 py-3.5 text-sm font-semibold text-[#294536] shadow-md transition-all hover:bg-[#F5F8EA] hover:gap-3"
              >
                Discover WellDigit
                <FiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurImpact;
