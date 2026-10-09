import { Link } from "react-router-dom";
import {
  FiBookOpen,
  FiCompass,
  FiHeart,
  FiArrowRight,
} from "react-icons/fi";

const highlights = [
  {
    icon: FiCompass,
    title: "Inspired by Ayurveda",
    desc: "Bringing timeless Ayurvedic wisdom into modern everyday wellness.",
  },
  {
    icon: FiHeart,
    title: "Wellness with Purpose",
    desc: "Encouraging simple, natural, and mindful choices for everyday life.",
  },
];

const OurStory = () => {
  return (
    <section className="bg-[#F5F8EA] py-20 text-[#294536]">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column - Story Card */}
          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-[32px] border border-[#E4E2D5] bg-white p-8 shadow-sm md:p-10">
              {/* Top Accent Icon */}
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F8EA] text-[#6C7E32]">
                <FiBookOpen className="h-6 w-6" />
              </div>

              <h3
                className="text-3xl font-semibold leading-tight text-[#294536]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Ancient wisdom for modern wellbeing.
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#737A70]">
                WellDigit was created with a simple belief — wellness should
                feel natural, meaningful, and easy to bring into everyday
                life. We combine the wisdom of Ayurveda with thoughtfully
                selected wellness products for the modern world.
              </p>

              {/* Highlights */}
              <div className="mt-8 space-y-4 border-t border-[#E8E7DC] pt-6">
                {highlights.map((item, idx) => {
                  const Icon = item.icon;

                  return (
                    <div key={idx} className="flex items-start gap-3.5">
                      <div className="mt-1 shrink-0 rounded-full bg-[#F5F8EA] p-2 text-[#6C7E32]">
                        <Icon className="h-4 w-4" />
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-[#294536]">
                          {item.title}
                        </h4>

                        <p className="mt-0.5 text-xs leading-relaxed text-[#858B7E]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Decorative Accents */}
              <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-[#F5F8EA]" />

              <div className="pointer-events-none absolute -right-3 top-10 h-2 w-2 rounded-full bg-[#C6A548]" />
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="space-y-6 lg:col-span-7">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E4E2D5] bg-white px-4 py-1.5 text-xs font-semibold text-[#6C7E32]">
                <FiCompass className="h-3.5 w-3.5" />
                Where WellDigit Began
              </div>

              <h2
                className="text-4xl font-semibold text-[#294536] md:text-5xl"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Our Story
              </h2>
            </div>

            <p className="text-base leading-relaxed text-[#737A70] md:text-lg">
              WellDigit began with a simple idea —{" "}
              <span className="font-semibold italic text-[#294536]">
                wellness should begin with conscious choices.
              </span>{" "}
              In a world filled with fast-paced routines and endless choices,
              we wanted to create a space where people could discover natural
              ways to care for themselves and embrace a more mindful lifestyle.
            </p>

            <p className="text-base leading-relaxed text-[#737A70]">
              Inspired by the principles of Ayurveda and the natural world,
              WellDigit brings together wellness essentials that fit
              comfortably into modern life. From everyday self-care to
              thoughtful lifestyle choices, our focus is on making the journey
              toward wellbeing simple, accessible, and intentional.
            </p>

            {/* Closing Quote */}
            <div className="my-6 rounded-2xl border-l-4 border-[#C6A548] bg-white p-5">
              <p className="text-base font-medium italic leading-relaxed text-[#294536]">
                “Wellness is not a destination. It is the collection of small,
                conscious choices we make every day.”
              </p>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#294536] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#20382B]"
              >
                Discover Our Story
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