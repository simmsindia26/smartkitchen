import { useState } from "react";
import { FiChevronDown, FiHelpCircle, FiMail, FiMessageCircle } from "react-icons/fi";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is Smart Kitchen?",
    answer:
      "Smart Kitchen is a premium culinary brand offering intelligent kitchen appliances, chef-grade tri-ply cookware, and precision culinary tools engineered for modern home cooking.",
  },
  {
    question: "Are your cookware products safe and toxin-free?",
    answer:
      "Yes. All our cookware is 100% free from PFOA, PTFE, lead, and cadmium. We use food-grade 304/316 stainless steel and non-toxic ceramic coatings that preserve the purity and flavor of your food.",
  },
  {
    question: "Are your cookware sets compatible with induction cooktops?",
    answer:
      "Yes. Our tri-ply and cast-iron cookware collections are designed with magnetic stainless steel bases compatible with induction, gas, electric, and ceramic cooktops.",
  },
  {
    question: "Do Smart Kitchen appliances come with a warranty?",
    answer:
      "All Smart Kitchen electronic appliances include a comprehensive 1-to-2 year manufacturer warranty covering electrical components, heating elements, and motor functions.",
  },
  {
    question: "How long does shipping and delivery take?",
    answer:
      "Orders are typically processed within 24–48 hours and delivered within 2–6 business days across India via insured courier partners.",
  },
  {
    question: "Can I return or exchange a product?",
    answer:
      "Yes. If your product is damaged, defective, or incorrect, you can request a return or replacement within 7 days of delivery under our Refund & Return Policy.",
  },
  {
    question: "How can I track my appliance order?",
    answer:
      "Once your package is dispatched, you will receive an automated tracking link with real-time courier updates via Email, SMS, and your account dashboard.",
  },
  {
    question: "How do I clean and maintain tri-ply cookware?",
    answer:
      "Allow the pan to cool before washing. Use warm water, mild dish soap, and a soft sponge. For stubborn food residues, soak in warm water with a dash of vinegar or baking soda.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-[#0C0D0E] min-h-screen py-16 text-white">
      <section className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E59819]/30 bg-[#E59819]/10 px-4 py-1.5 text-xs font-semibold text-[#E59819] mb-4">
            <FiHelpCircle />
            Help Center
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about Smart Kitchen, our intelligent appliances, cookware materials, and warranties.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl bg-[#13151A] border transition-all duration-200 ${
                  isOpen
                    ? "border-[#E59819]/50 shadow-md ring-1 ring-[#E59819]/20"
                    : "border-white/10 shadow-sm hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-medium text-white transition focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base md:text-lg font-semibold">
                    {faq.question}
                  </span>

                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                      isOpen
                        ? "bg-[#E59819] text-black rotate-180"
                        : "bg-white/10 text-gray-300"
                    }`}
                  >
                    <FiChevronDown className="h-5 w-5" />
                  </div>
                </button>

                {/* Animated Accordion Content */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-white/[0.08] px-6 py-5 text-sm md:text-base text-gray-300 leading-relaxed bg-white/[0.02]">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Support Banner */}
        <div className="mt-16 rounded-3xl bg-[#13151A] p-8 md:p-12 text-center text-white shadow-lg relative overflow-hidden border border-white/10">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E59819]/15 text-[#E59819] mx-auto">
              <FiMessageCircle className="h-6 w-6" />
            </div>
            <h2
              className="text-2xl md:text-3xl font-bold"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Still have questions?
            </h2>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              Our culinary specialists and appliance support team are always ready to assist you.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E59819] px-7 py-3.5 font-semibold text-black transition hover:bg-[#F5A623] shadow-md text-sm"
              >
                Contact Support
              </a>
              <a
                href="mailto:hello@smartkitchen.in"
                className="inline-flex items-center gap-2 rounded-xl bg-white/[0.06] px-7 py-3.5 font-semibold text-white transition hover:bg-white/10 border border-white/15 text-sm"
              >
                <FiMail className="h-4 w-4" />
                hello@smartkitchen.in
              </a>
            </div>
          </div>

          {/* Background Glow Accents */}
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#E59819]/10 blur-2xl pointer-events-none" />
          <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-[#E59819]/10 blur-2xl pointer-events-none" />
        </div>
      </section>
    </div>
  );
};

export default FAQ;
