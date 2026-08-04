import {
  FiAlertTriangle,
  FiCheckCircle,
  FiCreditCard,
  FiFeather,
  FiFileText,
  FiHelpCircle,
  FiMail,
  FiRefreshCw,
  FiShieldOff,
  FiShoppingBag,
  FiTag,
  FiTruck,
  FiUserCheck,
} from "react-icons/fi";

const TermsConditions = () => {
  return (
    <div className="bg-[#FAFBF9] min-h-screen py-16 text-gray-800">
      <section className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-12 border-b border-gray-200 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-semibold text-[#315C43] mb-4">
            <FiFileText />
            Legal Guidelines & Terms
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Terms & Conditions
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Last Updated: July 2026
          </p>
        </div>

        {/* Section 1: Acceptance of Terms */}
        <div className="mb-10 rounded-3xl bg-white p-8 shadow-sm border border-emerald-900/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-[#315C43]">
              <FiCheckCircle className="h-5 w-5" />
            </div>
            <h2
              className="text-2xl font-bold text-[#315C43]"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              1. Acceptance of Terms
            </h2>
          </div>
          <p className="text-gray-600 leading-relaxed">
            By accessing or using <strong>Beyond Waste</strong>, you agree to comply with and be bound by these Terms & Conditions. If you do not agree with any portion of these terms, please refrain from using our platform or services.
          </p>
        </div>

        {/* Policy Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Products */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
              <FiFeather className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              2. Handcrafted & Upcycled Products
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Every Beyond Waste creation is handcrafted using recycled, reclaimed, or upcycled materials. Due to the artisanal nature of our goods, subtle variations in color, texture, shape, or finish are natural and celebrate each item's unique identity.
            </p>
          </div>

          {/* Pricing */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
              <FiTag className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              3. Pricing & Currency
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              All prices listed across our website are in Indian Rupees (INR) and are subject to change without prior notice. Applicable taxes and shipping charges are calculated during checkout.
            </p>
          </div>

          {/* Orders */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
              <FiShoppingBag className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              4. Orders & Acceptance
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              We reserve the right to accept, limit, or decline any order due to stock availability, inadvertent pricing errors, unverified delivery addresses, or suspected fraudulent transactions.
            </p>
          </div>

          {/* Payments */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
              <FiCreditCard className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              5. Payment Processing
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Payments can be executed via our secure integrated payment options. Orders are dispatched only upon complete payment authorization or manual payment confirmation where applicable.
            </p>
          </div>

          {/* Shipping */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
              <FiTruck className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              6. Shipping Terms
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Delivery dates provided are estimates. Actual transit times may vary based on shipping destinations, logistics partner constraints, weather disruptions, or unforeseen events beyond our reasonable control.
            </p>
          </div>

          {/* Intellectual Property */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              7. Intellectual Property
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              All website materials—including product photography, artwork, logos, copy, visual layouts, and brand assets—are owned by Beyond Waste. Unauthorized duplication or redistribution is strictly prohibited.
            </p>
          </div>

          {/* User Responsibilities */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
              <FiUserCheck className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              8. User Responsibilities
            </h2>
            <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside leading-relaxed">
              <li>Submit accurate, current personal and delivery details.</li>
              <li>Avoid actions that disrupt site infrastructure or security.</li>
              <li>Refrain from uploading unlawful or harmful software/content.</li>
              <li>Adhere to all applicable local and international laws.</li>
            </ul>
          </div>

          {/* Limitation of Liability */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <FiShieldOff className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              9. Limitation of Liability
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Beyond Waste shall not be held liable for indirect, incidental, or consequential damages resulting from site usage, purchasing decisions, or product handling, except where mandated by statutory law.
            </p>
          </div>
        </div>

        {/* Changes to Terms */}
        <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm border border-gray-100 flex gap-4 items-start">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-[#315C43] shrink-0">
            <FiRefreshCw className="h-5 w-5" />
          </div>
          <div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              10. Changes to Terms & Conditions
            </h2>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              We reserve the right to modify these terms periodically. Continued access to or use of our platform following any updates constitutes explicit acceptance of the updated terms.
            </p>
          </div>
        </div>

        {/* Contact Support Section */}
        <div className="mt-12 rounded-3xl bg-[#315C43] p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-emerald-200 text-sm font-semibold">
              <FiHelpCircle /> Questions About Terms?
            </div>
            <h3
              className="text-2xl font-bold"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Need legal or terms clarification?
            </h3>
            <p className="text-emerald-100 text-sm">
              Our team is available to assist you with any questions regarding our terms.
            </p>
          </div>

          <a
            href="mailto:hello@beyondwaste.in"
            className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 font-semibold text-[#315C43] transition hover:bg-emerald-50 shadow-md shrink-0"
          >
            <FiMail className="h-5 w-5" />
            hello@beyondwaste.in
          </a>
        </div>
      </section>
    </div>
  );
};

export default TermsConditions;