import { useState } from "react";
import { FiChevronDown, FiHelpCircle, FiMail, FiMessageCircle } from "react-icons/fi";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is Beyond Waste?",
    answer:
      "Beyond Waste is a sustainable gifting brand that transforms discarded and upcycled materials into beautiful, eco-friendly products.",
  },
  {
    question: "Are your products handmade?",
    answer:
      "Yes. Most of our products are handcrafted by skilled artisans using recycled, reclaimed, and environmentally responsible materials.",
  },
  {
    question: "Do you deliver across India?",
    answer:
      "Yes, we deliver to most locations across India through our trusted logistics partners.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Orders are generally delivered within 2–7 business days depending on your location.",
  },
  {
    question: "Can I cancel my order?",
    answer:
      "Yes. Orders can be cancelled before they are shipped. Once dispatched, cancellations are no longer possible.",
  },
  {
    question: "Do you accept returns?",
    answer:
      "Yes. Eligible products can be returned within 7 days of delivery as per our Refund & Return Policy.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order is shipped, you'll receive a tracking link via Email, SMS, or WhatsApp.",
  },
  {
    question: "Are your products environmentally friendly?",
    answer:
      "Absolutely. Sustainability is at the heart of Beyond Waste. We focus on reducing waste by creating high-quality products from recycled and upcycled materials.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-[#FAFBF9] min-h-screen py-16 text-gray-800">
      <section className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-semibold text-[#315C43] mb-4">
            <FiHelpCircle />
            Help Center
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about Beyond Waste, our sustainable mission, and our handcrafted products.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl bg-white border transition-all duration-200 ${
                  isOpen
                    ? "border-emerald-500/50 shadow-md ring-1 ring-emerald-500/20"
                    : "border-gray-200/80 shadow-sm hover:border-gray-300"
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-medium text-gray-900 transition focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base md:text-lg font-semibold">
                    {faq.question}
                  </span>

                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                      isOpen
                        ? "bg-[#315C43] text-white rotate-180"
                        : "bg-gray-100 text-gray-500"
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
                    <div className="border-t border-gray-100 px-6 py-5 text-sm md:text-base text-gray-600 leading-relaxed bg-emerald-50/20">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Support Banner */}
        <div className="mt-16 rounded-3xl bg-[#315C43] p-8 md:p-12 text-center text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-800/80 text-emerald-200 mx-auto">
              <FiMessageCircle className="h-6 w-6" />
            </div>
            <h2
              className="text-2xl md:text-3xl font-bold"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Still have questions?
            </h2>
            <p className="text-emerald-100 text-sm md:text-base leading-relaxed">
              Our support team is always ready to help you with your orders, products, or custom gifting requirements.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-[#315C43] transition hover:bg-emerald-50 shadow-md text-sm"
              >
                Contact Us
              </a>
              <a
                href="mailto:hello@beyondwaste.in"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-800/60 px-7 py-3.5 font-semibold text-white transition hover:bg-emerald-800 border border-emerald-700/50 text-sm"
              >
                <FiMail className="h-4 w-4" />
                hello@beyondwaste.in
              </a>
            </div>
          </div>

          {/* Background Glow Accents */}
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-emerald-800/30 blur-2xl pointer-events-none" />
          <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-emerald-800/30 blur-2xl pointer-events-none" />
        </div>
      </section>
    </div>
  );
};

export default FAQ;