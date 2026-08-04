import { Link } from "react-router-dom";
import { FiBookOpen, FiCompass, FiAward, FiArrowRight } from "react-icons/fi";

const highlights = [
  {
    icon: FiCompass,
    title: "Creative Upcycling",
    desc: "Reframing discarded materials into purposeful design.",
  },
  {
    icon: FiAward,
    title: "Preserving Craft",
    desc: "Supporting traditional artisans and handmade skill.",
  },
];

const OurStory = () => {
  return (
    <section className="bg-[#FAFBF9] py-20 text-gray-800">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Visual Card & Image Accent */}
          <div className="lg:col-span-5 relative">
            <div className="relative overflow-hidden rounded-[36px] bg-white border border-gray-200/80 p-8 md:p-10 shadow-lg">
              {/* Top Accent Icon */}
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100/80 text-[#315C43] mb-6">
                <FiBookOpen className="h-6 w-6" />
              </div>

              <h3
                className="text-3xl font-bold text-gray-900 leading-tight"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Seeing possibilities where others see waste.
              </h3>

              <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                What began as a passion for creativity and sustainability gradually grew into an initiative focused on upcycling, handmade products, sustainable gifting, and custom décor.
              </p>

              <div className="mt-8 space-y-4 pt-6 border-t border-gray-100">
                {highlights.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3.5">
                      <div className="mt-1 rounded-full bg-emerald-50 p-2 text-[#315C43] shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Decorative Circle */}
              <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-emerald-50 pointer-events-none -z-0" />
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 px-4 py-1.5 text-xs font-semibold text-[#315C43] mb-3">
                <FiCompass className="h-3.5 w-3.5" />
                Where It Began
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold text-gray-900"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Our Story
              </h2>
            </div>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              Beyond Waste began with a simple idea — <span className="font-semibold text-gray-900 italic">to see possibilities where others see waste</span>. In a world where materials are often used once and discarded, we wanted to create a different approach by giving unwanted materials a new purpose.
            </p>

            <p className="text-base text-gray-600 leading-relaxed">
              Along the way, we discovered that sustainability is not only about protecting the environment; it is also about supporting people, preserving craftsmanship, and inspiring better everyday choices. Today, Beyond Waste brings together creativity, conscious consumption, and responsible practices to create products and experiences with purpose.
            </p>

            {/* Closing Quote Accent Banner */}
            <div className="rounded-2xl bg-emerald-900/5 border-l-4 border-[#315C43] p-5 my-6">
              <p className="text-base font-medium text-[#315C43] italic">
                “Our journey continues to challenge the traditional idea of waste and encourage everyone to look at discarded materials differently. Because sometimes, all waste needs is a second chance.”
              </p>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#315C43] px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#274835]"
              >
                Read More About Us
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurStory;