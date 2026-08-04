import {
  FiAlertCircle,
  FiClock,
  FiDollarSign,
  FiHelpCircle,
  FiMail,
  FiPackage,
  FiRefreshCw,
  FiRotateCcw,
  FiTruck,
} from "react-icons/fi";

const RefundPolicy = () => {
  return (
    <div className="bg-[#FAFBF9] min-h-screen py-16 text-gray-800">
      <section className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-12 border-b pb-8 border-gray-200">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-semibold text-[#315C43] mb-4">
            <FiRotateCcw />
            Customer Satisfaction & Assurance
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Refund & Return Policy
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Last Updated: July 2026
          </p>
        </div>

        {/* Introduction Callout */}
        <div className="mb-10 rounded-3xl bg-white p-8 shadow-sm border border-emerald-900/10">
          <h2
            className="text-2xl font-bold text-[#315C43] mb-3"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            1. Our Commitment
          </h2>
          <p className="text-gray-600 leading-relaxed">
            At <strong>Beyond Waste</strong>, every product is handcrafted with care using recycled and upcycled materials. We strive to ensure that every order reaches you in excellent condition while supporting sustainable practices.
          </p>
          <div className="mt-4 rounded-xl bg-emerald-50/70 p-4 border-l-4 border-[#315C43] text-sm text-[#315C43] font-medium">
            Note: Slight variations in color, texture, or pattern are natural in upcycled materials and make each piece unique—not defective!
          </div>
        </div>

        {/* Policy Details Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Eligibility */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
              <FiPackage className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              2. Return Eligibility
            </h2>
            <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside leading-relaxed">
              <li>Return requests must be raised within 7 days of delivery.</li>
              <li>The product must be unused and in its original packaging.</li>
              <li>Proof of purchase (Order ID or invoice) is required.</li>
              <li>Customized or personalized products cannot be returned.</li>
            </ul>
          </div>

          {/* Non-Returnable Items */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-600">
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              3. Non-Returnable Items
            </h2>
            <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside leading-relaxed">
              <li>Customized or bespoke orders.</li>
              <li>Digital vouchers and gift cards.</li>
              <li>Products damaged due to customer misuse.</li>
              <li>Items returned without their original tag or packaging.</li>
            </ul>
          </div>

          {/* Damaged or Incorrect Products */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <FiAlertCircle className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              4. Damaged or Incorrect Products
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              If you receive a damaged, defective, or wrong product, please contact us within <strong>48 hours of delivery</strong> along with clear photos/videos of the item and its outer box packaging.
            </p>
          </div>

          {/* Refund Process */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
              <FiDollarSign className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              5. Refund Process
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Once your return is inspected and approved, the refund will be credited to your original payment method within <strong>5–7 business days</strong>.
            </p>
          </div>

          {/* Exchange Policy */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
              <FiRefreshCw className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              6. Exchange Policy
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Exchanges are available exclusively for defective, damaged, or incorrect items, subject to current stock availability.
            </p>
          </div>

          {/* Cancellations & Shipping */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#315C43]">
              <FiTruck className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              7. Cancellation & Shipping Fees
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Orders can be cancelled before dispatch. Once shipped, cancellations are disabled. Standard shipping fees are non-refundable unless the return is due to an error on our part.
            </p>
          </div>
        </div>

        {/* Contact Support Section */}
        <div className="mt-12 rounded-3xl bg-[#315C43] p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-emerald-200 text-sm font-semibold">
              <FiHelpCircle /> Need Assistance?
            </div>
            <h3
              className="text-2xl font-bold"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Have questions about your order?
            </h3>
            <p className="text-emerald-100 text-sm">
              Our support team is here to guide you through returns or replacements.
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

export default RefundPolicy;