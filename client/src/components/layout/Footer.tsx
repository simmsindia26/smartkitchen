
import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiArrowUpRight,
  FiStar,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-white/[0.08] bg-[#090A0D] text-white">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#E59819]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">

          {/* BRAND */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center transition-transform hover:scale-[1.02]"
            >
              <img
                src="/logo.png"
                alt="Smart Kitchen"
                className="h-12 w-auto max-w-[220px] object-contain"
              />
            </Link>

            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#9CA3AF] sm:text-sm">
              Discover intelligent smart appliances, tri-ply stainless cookware,
              and precision culinary tools engineered for effortless everyday cooking.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-gray-300 backdrop-blur-md transition hover:border-[#E59819] hover:bg-[#E59819] hover:text-black hover:shadow-[0_0_15px_rgba(229,152,25,0.4)]"
              >
                <FiFacebook size={15} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-gray-300 backdrop-blur-md transition hover:border-[#E59819] hover:bg-[#E59819] hover:text-black hover:shadow-[0_0_15px_rgba(229,152,25,0.4)]"
              >
                <FiInstagram size={15} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-gray-300 backdrop-blur-md transition hover:border-[#E59819] hover:bg-[#E59819] hover:text-black hover:shadow-[0_0_15px_rgba(229,152,25,0.4)]"
              >
                <FiLinkedin size={15} />
              </a>
            </div>
          </div>

          {/* EXPLORE */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#E59819]">
              Explore
            </h4>

            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/shop" className="text-gray-300 transition hover:text-[#E59819]">
                  Shop All Products
                </Link>
              </li>

              <li>
                <Link to="/book-service" className="text-gray-300 transition hover:text-[#E59819]">
                  Book Maintenance
                </Link>
              </li>

              <li>
                <Link to="/events" className="text-gray-300 transition hover:text-[#E59819]">
                  Cooking Masterclasses
                </Link>
              </li>

              <li>
                <Link to="/blogs" className="text-gray-300 transition hover:text-[#E59819]">
                  Culinary Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* COMPANY & POLICIES */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#E59819]">
              Company
            </h4>

            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/about" className="text-gray-300 transition hover:text-[#E59819]">
                  About Smart Kitchen
                </Link>
              </li>

              <li>
                <Link to="/contact" className="text-gray-300 transition hover:text-[#E59819]">
                  Contact Us
                </Link>
              </li>

              <li>
                <Link to="/privacy-policy" className="text-gray-300 transition hover:text-[#E59819]">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link to="/terms-and-conditions" className="text-gray-300 transition hover:text-[#E59819]">
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link to="/refund-policy" className="text-gray-300 transition hover:text-[#E59819]">
                  Refund & Warranty Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#E59819]">
              Get In Touch
            </h4>

            <div className="mt-4 space-y-3">

              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 backdrop-blur-md">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E59819]/15 text-[#E59819]">
                  <FiMapPin size={15} />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Location
                  </p>
                  <p className="truncate text-xs text-gray-200">
                    Bhubaneswar, Odisha, India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 backdrop-blur-md">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E59819]/15 text-[#E59819]">
                  <FiPhone size={15} />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Call Us
                  </p>
                  <p className="truncate text-xs text-gray-200">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 backdrop-blur-md">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E59819]/15 text-[#E59819]">
                  <FiMail size={15} />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    Email Us
                  </p>
                  <p className="truncate text-xs text-gray-200">
                    hello@smartkitchen.in
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* BOTTOM BRAND STRIP */}
        <div className="mt-12 border-t border-white/[0.08] pt-6">
          <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <p className="font-display text-xs font-semibold text-white sm:text-sm">
                Intelligent appliances, precision cookware.
              </p>

              <p className="mt-0.5 text-[11px] text-[#9CA3AF]">
                Explore our latest smart cooking innovations and chef-grade collections.
              </p>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E59819] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black shadow-md shadow-[#E59819]/25 transition hover:bg-[#F5A623]"
            >
              <span>Explore Shop</span>
              <FiArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/[0.08] bg-[#07080A]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] text-[#9CA3AF]">
            © {year} Smart Kitchen. All Rights Reserved.
          </p>

          <div className="flex items-center gap-2 text-[11px] text-[#9CA3AF]">
            <FiStar size={11} className="text-[#E59819]" />
            <span>
              Engineered for modern homes and passionate cooks.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
