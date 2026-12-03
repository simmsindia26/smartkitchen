import {
  FiDatabase,
  FiGlobe,
  FiHelpCircle,
  FiLock,
  FiMail,
  FiShield,
  FiUserCheck,
} from "react-icons/fi";

const PrivacyPolicy = () => {
  return (
    <div className="bg-[#0C0D0E] min-h-screen py-16 text-gray-800">
      <section className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-12 border-b border-gray-200 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-xs font-semibold text-[#E59819] mb-4">
            <FiShield />
            Data Protection & Privacy
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Privacy Policy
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
            1. Introduction
          </h2>
          <p className="text-gray-600 leading-relaxed">
            At <strong>Smart Kitchen</strong>, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect your information when you browse our website, interact with our services, or make a purchase.
          </p>
        </div>

        {/* Policy Details Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Information We Collect */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
              <FiDatabase className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              2. Information We Collect
            </h2>
            <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside leading-relaxed">
              <li>Full Name and Contact Details</li>
              <li>Email Address and Phone Number</li>
              <li>Shipping and Billing Address</li>
              <li>Payment and Order Transaction Details</li>
              <li>Order History & Saved Items</li>
              <li>Device, IP, and Browser Information</li>
            </ul>
          </div>

          {/* How We Use Your Information */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
              <FiShield className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              3. How We Use Your Information
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              We use your information to process orders efficiently, provide timely customer support, enhance our website performance, personalize your shopping experience, and send important service updates.
            </p>
          </div>

          {/* Cookies */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              4. Cookies & Tracking
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              We use cookies and similar technologies to maintain session state, store your cart preferences, measure traffic patterns, and deliver a smooth browsing experience across devices.
            </p>
          </div>

          {/* Data Security */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
              <FiLock className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              5. Data Security
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              We implement robust, industry-standard administrative and technical security safeguards to keep your personal data protected against unauthorized access, alteration, or disclosure.
            </p>
          </div>

          {/* Third-Party Services */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
              <FiGlobe className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              6. Third-Party Partners
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              We collaborate with trusted third-party providers (such as payment gateways, logistics services, and analytics platforms) strictly to complete your orders and improve our platform.
            </p>
          </div>

          {/* Your Rights */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#E59819]">
              <FiUserCheck className="h-6 w-6" />
            </div>
            <h2
              className="text-xl font-bold text-gray-900"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              7. Your Rights & Choices
            </h2>
            <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside leading-relaxed">
              <li>Request access to your personal information.</li>
              <li>Request corrections to inaccurate or outdated data.</li>
              <li>Request full deletion of your profile and account.</li>
              <li>Opt out of marketing communications at any time.</li>
            </ul>
          </div>
        </div>

        {/* Contact Support Section */}
        <div className="mt-12 rounded-3xl bg-[#0E0F13] p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-emerald-200 text-sm font-semibold">
              <FiHelpCircle /> Questions About Your Data?
            </div>
            <h3
              className="text-2xl font-bold"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Reach out to our Privacy Team
            </h3>
            <p className="text-emerald-100 text-sm">
              We are here to assist with any data inquiries, requests, or updates.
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

export default PrivacyPolicy;