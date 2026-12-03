import { Link } from "react-router-dom";
import {
  FiCpu,
  FiAward,
  FiArrowRight,
  FiCompass,
} from "react-icons/fi";

const highlights = [
  {
    icon: FiCpu,
    title: "Intelligent Kitchen Innovation",
    desc: "Bringing precision technology, smart sensors, and intuitive controls into everyday cooking.",
  },
  {
    icon: FiAward,
    title: "Chef-Grade Craftsmanship",
    desc: "Multi-ply stainless steel, durable cast iron, and non-toxic materials built for a lifetime.",
  },
];

const OurStory = () => {
  return (
    <section className="relative bg-[#0C0D0E] py-14 text-white sm:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column - Story Card */}
          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#131418]/90 p-6 backdrop-blur-xl shadow-xl sm:p-8">
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E59819]/15 text-[#E59819]">
                <FiCpu className="h-5 w-5" />
              </div>

              <h3 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                Smart innovation for the modern culinary home.
              </h3>

              <p className="mt-3 text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
                Smart Kitchen was created with a simple belief — cooking should
                feel intuitive, joyful, and effortless. We blend state-of-the-art
                kitchen technology with durable, chef-grade cookware designed to
                elevate every meal you prepare.
              </p>

              {/* Highlights */}
              <div className="mt-6 space-y-3.5 border-t border-white/[0.08] pt-5">
                {highlights.map((item, idx) => {
                  const Icon = item.icon;

                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0 rounded-xl bg-[#E59819]/15 p-2 text-[#E59819]">
                        <Icon className="h-4 w-4" />
                      </div>

                      <div>
                        <h4 className="text-xs sm:text-sm font-semibold text-white">
                          {item.title}
                        </h4>

                        <p className="mt-0.5 text-[11px] leading-relaxed text-[#9CA3AF]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-[#E59819]/10 blur-2xl" />
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="space-y-5 lg:col-span-7">
            <div>
              <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E59819]">
                <FiCompass className="h-3.5 w-3.5" />
                Where Smart Kitchen Began
              </div>

              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                Our <span className="text-gold-pure">Story</span>
              </h2>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-[#9CA3AF] md:text-base">
              Smart Kitchen began with a simple idea —{" "}
              <span className="font-semibold italic text-[#E59819]">
                great living starts in the heart of the home: the kitchen.
              </span>{" "}
              In a world of busy schedules and endless choices, preparing fresh,
              wholesome meals shouldn't feel like a chore. We set out to design
              intelligent kitchen appliances and precision cookware that make everyday
              cooking seamless, enjoyable, and efficient.
            </p>

            <p className="text-xs sm:text-sm leading-relaxed text-[#9CA3AF]">
              From smart air fryers and precision induction cookers to tri-ply
              stainless cookware and ergonomic chef tools, Smart Kitchen curates
              culinary essentials built for precision, durability, and health.
              Our mission is to help home cooks of all skill levels achieve
              restaurant-quality results with confidence.
            </p>

            {/* Closing Quote */}
            <div className="my-5 rounded-2xl border-l-4 border-[#E59819] bg-[#14151B]/80 p-4 backdrop-blur-md">
              <p className="text-xs sm:text-sm font-medium italic leading-relaxed text-gray-200">
                “A smart kitchen turns everyday cooking into an effortless craft —
                blending technology, precision, and culinary passion.”
              </p>
            </div>

            {/* CTA */}
            <div className="pt-1">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#E59819] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-lg shadow-[#E59819]/30 transition-all hover:bg-[#F5A623] hover:shadow-[0_0_20px_rgba(229,152,25,0.4)]"
              >
                <span>Discover Our Story</span>
                <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
