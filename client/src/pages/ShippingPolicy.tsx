import {
  FiAlertTriangle,
  FiClock,
  FiDollarSign,
  FiGlobe,
  FiHelpCircle,
  FiMail,
  FiMapPin,
  FiPackage,
  FiTruck,
} from "react-icons/fi";

const ShippingPolicy = () => {
  return (
    <div className="bg-[#0C0D0E] min-h-screen py-16 text-gray-800">
      <section className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-12 border-b border-gray-200 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-semibold text-[#E59819] mb-4">
            <FiTruck />
            Fast & Conscious Delivery
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Shipping Policy
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Last Updated: July 2026
          </p>
        </div>

        {/* Introduction Callout */}
        <div className="mb-10 rounded-3xl bg-white p-8 shadow-sm border border-emerald-900/10">
          <h2
            className="text-2xl font-bold text-[#E59819] mb-3"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            1. Order Processing
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Orders at <strong>Smart Kitchen</strong> are processed within <strong>1–2 business days</strong> after payment confirmation. Orders placed on weekends or public holidays will be processed on the next business day.
          </p>
        </div>

        {/* Policy Details Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Delivery Timeline */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
              <FiClock className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              2. Delivery Timeline
            </h2>
            <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside leading-relaxed">
              <li><strong>Metro Cities:</strong> 2–5 Business Days</li>
              <li><strong>Other Cities:</strong> 4–7 Business Days</li>
              <li><strong>Remote Areas:</strong> 7–10 Business Days</li>
            </ul>
            <p className="text-xs text-gray-500 italic pt-2">
              Note: Delivery timelines are estimates and may vary due to weather conditions, courier delays, or unforeseen circumstances.
            </p>
          </div>

          {/* Shipping Charges */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
              <FiDollarSign className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              3. Shipping Charges
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Shipping charges are calculated during checkout based on delivery location, package weight, and active promotional offers.
            </p>
            <div className="rounded-xl bg-emerald-50/70 p-3 text-xs text-[#E59819] font-medium border-l-4 border-[#315C43]">
              Free shipping is automatically applied on eligible order amounts or promotional campaigns.
            </div>
          </div>

          {/* Order Tracking */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
              <FiPackage className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              4. Order Tracking
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Once your handcrafted items have dispatched, you will receive a tracking link via email, SMS, or WhatsApp to follow your parcel in real time.
            </p>
          </div>

          {/* Delivery Attempts & Address Accuracy */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
              <FiMapPin className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              5. Delivery Attempts & Accuracy
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Couriers will make multiple delivery attempts. Please ensure your shipping details are accurate; Smart Kitchen cannot be responsible for losses due to incorrect address entries.
            </p>
          </div>

          {/* Damaged Packages */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <FiAlertTriangle className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              6. Damaged Packages
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              If your package appears damaged upon arrival, please photograph the parcel prior to opening and inform our customer care team within <strong>48 hours</strong>.
            </p>
          </div>

          {/* International Shipping */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
              <FiGlobe className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              7. International Shipping
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              International shipping availability depends on regional carrier support. Applicable customs duties, import taxes, or local charges are the buyer's responsibility.
            </p>
          </div>
        </div>

        {/* Contact Support Section */}
        <div className="mt-12 rounded-3xl bg-[#0E0F13] p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-emerald-200 text-sm font-semibold">
              <FiHelpCircle /> Need Shipping Support?
            </div>
            <h3
              className="text-2xl font-bold"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Have questions about your delivery status?
            </h3>
            <p className="text-emerald-100 text-sm">
              Our support team is happy to assist you with order updates or tracking queries.
            </p>
          </div>

          <a
            href="mailto:hello@beyondwaste.in"
            className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 font-semibold text-[#E59819] transition hover:bg-emerald-50 shadow-md shrink-0"
          >
            <FiMail className="h-5 w-5" />
            hello@beyondwaste.in
          </a>
        </div>
      </section>
    </div>
  );
};

export default ShippingPolicy;