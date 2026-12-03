import { Link as RouterLink } from "react-router-dom";
import {
  FiArrowRight,
  FiCpu,
  FiAward,
  FiZap,
  FiShield,
} from "react-icons/fi";

const OurStory = () => {
  return (
    <div className="bg-[#0C0D0E] text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0E0F13] py-20 md:py-28 text-white border-b border-white/[0.08]">
        <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
          <span className="inline-block rounded-full bg-[#E59819]/15 border border-[#E59819]/30 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#E59819] uppercase mb-4">
            Culinary Passion & Engineering
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            The Story of <span className="text-[#E59819]">Smart Kitchen</span>
          </h1>
          <p className="mt-6 text-base md:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Every culinary innovation begins with a simple question:{" "}
            <span className="italic font-medium text-white">
              “How can we make cooking faster, healthier, and more enjoyable for everyone?”
            </span>
          </p>
        </div>

        {/* Soft Background Decorative Glows */}
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#E59819]/10 blur-2xl pointer-events-none" />
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-[#E59819]/10 blur-2xl pointer-events-none" />
      </section>

      {/* Narrative Section 1 */}
      <section className="container mx-auto px-4 py-16 md:py-24 max-w-5xl">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <h2
              className="text-3xl md:text-4xl font-bold text-white leading-snug"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Reinventing the Heart of the Home
            </h2>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
              The kitchen is where families connect, stories are shared, and nourishing
              traditions come alive. Yet for millions of busy individuals and families,
              cooking has often felt like an arduous chore complicated by uneven pans,
              clunky appliances, and guesswork.
            </p>
            <div className="border-l-4 border-[#E59819] pl-5 italic text-[#E59819] font-medium text-base md:text-lg bg-[#14151B] py-4 rounded-r-xl">
              “Smart Kitchen was founded on the belief that modern engineering and
              intelligent design can bring joy, precision, and ease back into home cooking.”
            </div>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
              We brought together experienced culinary professionals, materials scientists,
              and industrial designers to create a family of kitchen appliances and
              cookware that work in harmony with your busy life. From precision temperature
              regulation to multi-layer thermal induction, our products take the stress
              out of cooking.
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop"
              alt="Smart Kitchen cookware and intelligent appliances"
              className="rounded-3xl shadow-2xl object-cover h-[460px] w-full border border-white/10"
            />
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-[#13151A] p-6 shadow-2xl border border-white/10 max-w-xs hidden sm:block">
              <p className="text-sm font-bold text-white">
                Engineered for Perfection
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Precision heating, non-toxic materials, and lasting chef-grade quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="bg-[#0E0F13] py-20 border-y border-white/[0.08]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2
              className="text-3xl md:text-4xl font-bold text-white"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Intelligent Culinary Principles
            </h2>
            <p className="mt-4 text-gray-400 leading-relaxed text-sm md:text-base">
              Every Smart Kitchen appliance and cookware piece is guided by four foundational
              design standards built for everyday culinary excellence.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl bg-[#13151A] p-7 border border-white/10 transition hover:-translate-y-1 hover:border-[#E59819]/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                <FiCpu className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">Smart Technology</h3>
              <p className="mt-2 text-xs text-gray-400 leading-relaxed">
                Micro-temperature sensors and digital smart presets guarantee that food is cooked thoroughly without burning or drying out.
              </p>
            </div>

            <div className="rounded-3xl bg-[#13151A] p-7 border border-white/10 transition hover:-translate-y-1 hover:border-[#E59819]/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                <FiAward className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">Tri-Ply Cookware</h3>
              <p className="mt-2 text-xs text-gray-400 leading-relaxed">
                Multi-clad stainless steel encapsulating high-conductive aluminum cores ensures instant, uniform heat spreading across the pan.
              </p>
            </div>

            <div className="rounded-3xl bg-[#13151A] p-7 border border-white/10 transition hover:-translate-y-1 hover:border-[#E59819]/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                <FiShield className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">
                Toxin-Free Purity
              </h3>
              <p className="mt-2 text-xs text-gray-400 leading-relaxed">
                100% free from PFOA, PTFE, lead, and cadmium, keeping all meals healthy, nutrient-rich, and chemically unadulterated.
              </p>
            </div>

            <div className="rounded-3xl bg-[#13151A] p-7 border border-white/10 transition hover:-translate-y-1 hover:border-[#E59819]/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819]">
                <FiZap className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">Thermal Efficiency</h3>
              <p className="mt-2 text-xs text-gray-400 leading-relaxed">
                Engineered for rapid heat absorption that saves up to 35% on gas and electricity while delivering faster cooking times.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mindset Section */}
      <section className="container mx-auto px-4 py-20 max-w-4xl text-center">
        <h2
          className="text-3xl md:text-4xl font-bold text-white"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Transforming Daily Cooking into Creative Art
        </h2>

        <p className="mt-6 text-base md:text-lg text-gray-300 leading-relaxed">
          When cooking feels effortless, delicious food naturally becomes the centerpiece
          of daily family life.
        </p>

        <div className="my-8 inline-block rounded-3xl bg-[#14151B] px-8 py-6 border border-[#E59819]/30 shadow-lg">
          <span
            className="text-2xl md:text-3xl font-bold text-[#E59819]"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            “Cook with precision. Savor every flavor.”
          </span>
        </div>

        <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto text-sm md:text-base">
          As we continue to grow, our vision is to bring state-of-the-art culinary
          convenience and lifetime durability into millions of homes, making cooking
          fresh, homemade dishes an everyday pleasure.
        </p>
      </section>

      {/* Closing Callout Footer */}
      <section className="bg-[#0E0F13] text-white py-16 border-t border-white/[0.08]">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-[#E59819] font-semibold mb-3">
            Your Culinary Journey Starts Here
          </p>
          <h3
            className="text-3xl md:text-4xl font-bold italic"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            “Experience the next generation of smart kitchen living.”
          </h3>

          <div className="mt-8">
            <RouterLink
              to="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E59819] px-8 py-3.5 font-bold uppercase tracking-wider text-black transition hover:bg-[#F5A623] shadow-lg shadow-[#E59819]/30"
            >
              <span>Explore Kitchen Appliances & Cookware</span>
              <FiArrowRight />
            </RouterLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStory;
