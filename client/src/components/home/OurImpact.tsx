import { Link } from "react-router-dom";
import { 
  FiRefreshCw, 
  FiHeart, 
  FiGlobe, 
  FiArrowRight, 
  FiFeather 
} from "react-icons/fi";

const impactPillars = [
  {
    icon: FiRefreshCw,
    title: "Circular Mindset",
    description:
      "We transform discarded and underutilized materials into useful, thoughtfully designed products, keeping items out of landfills.",
  },
  {
    icon: FiHeart,
    title: "Empowering Artisans",
    description:
      "We support traditional handmade craftsmanship, creating opportunities for local artisans and communities to thrive in a green economy.",
  },
  {
    icon: FiGlobe,
    title: "Accessible Sustainability",
    description:
      "From eco-gifting to custom decor initiatives, we make conscious, sustainable living practical, creative, and accessible for everyone.",
  },
];

const OurImpact = () => {
  return (
    <section className="bg-white py-24 text-gray-800">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 px-4 py-1.5 text-xs font-semibold text-[#315C43] mb-4">
            <FiFeather className="h-3.5 w-3.5" />
            Making a Difference
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Our Impact
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            At Beyond Waste, we believe that every small sustainable action can
            create a larger ripple effect. Through upcycling and creative reuse,
            we turn discarded resources into practical art.
          </p>
        </div>

        {/* Impact Pillars Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {impactPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group relative flex flex-col items-center rounded-3xl border border-gray-100 bg-[#FAFBF9] p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/5"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-[#315C43] transition-colors duration-300 group-hover:bg-[#315C43] group-hover:text-white">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Featured Inspiration Quote & Callout */}
        <div className="mt-16 overflow-hidden rounded-[40px] bg-[#315C43] p-8 md:p-14 text-white shadow-xl relative">
          {/* Subtle Background Accent Circle */}
          <div className="absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-white/5 blur-2xl pointer-events-none" />
          
          <div className="relative z-10 mx-auto max-w-4xl text-center space-y-6">
            <p className="text-emerald-200 text-xs md:text-sm uppercase tracking-widest font-semibold">
              Inspiring Conscious Change
            </p>

            <blockquote
              className="text-2xl md:text-4xl font-normal leading-snug italic"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              “Our greatest impact is the change in perspective we hope to inspire. We want people and organizations to pause before throwing something away and ask:{" "}
              <span className="text-emerald-300 font-semibold not-italic underline decoration-emerald-400/50 underline-offset-8">
                ‘Can this become something more?’
              </span>”
            </blockquote>

            <p className="text-emerald-100/90 text-sm md:text-base max-w-2xl mx-auto pt-2">
              Together, we can turn waste into value and conscious choices into lasting, positive change.
            </p>

            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-[#315C43] transition-all hover:bg-emerald-50 hover:gap-3 shadow-md"
              >
                Learn More About Our Journey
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