import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSun,
  FiArrowUpRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-[#294536] text-white">
      {/* =====================================================
          MAIN FOOTER
      ===================================================== */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          {/* =================================================
              BRAND
          ================================================= */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F8EA]">
                <FiSun
                  size={21}
                  className="text-[#6C7E32]"
                />
              </div>

              <span className="font-display text-3xl font-semibold tracking-tight text-white">
                WellDigit
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              Discover thoughtfully selected natural and Ayurvedic
              products designed to bring simple, conscious wellness
              into everyday life.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-2.5">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-[#C6A548] hover:bg-[#C6A548] hover:text-white"
              >
                <FiFacebook size={17} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-[#C6A548] hover:bg-[#C6A548] hover:text-white"
              >
                <FiInstagram size={17} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-[#C6A548] hover:bg-[#C6A548] hover:text-white"
              >
                <FiLinkedin size={17} />
              </a>
            </div>

            {/* Natural Message */}
            <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-xs text-white/75">
              <FiSun
                size={13}
                className="text-[#D6C36A]"
              />
              <span>Rooted in natural living</span>
            </div>
          </div>

          {/* =================================================
              SHOP
          ================================================= */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              Shop
            </h3>

            <div className="mt-4 h-px w-8 bg-[#C6A548]" />

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/shop"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  All Products
                </Link>
              </li>

              <li>
                <Link
                  to="/festivals"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  Festival Collections
                </Link>
              </li>

              <li>
                <Link
                  to="/events"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  Events
                </Link>
              </li>

              <li>
                <Link
                  to="/blogs"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  Blogs
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* =================================================
              COMPANY
          ================================================= */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              Company
            </h3>

            <div className="mt-4 h-px w-8 bg-[#C6A548]" />

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/privacy-policy"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/terms-conditions"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link
                  to="/refund-policy"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  Refund Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/shipping-policy"
                  className="text-sm text-white/65 transition hover:text-white"
                >
                  Shipping Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* =================================================
              CONTACT
          ================================================= */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              Get in Touch
            </h3>

            <div className="mt-4 h-px w-8 bg-[#C6A548]" />

            <div className="mt-5 space-y-3">
              {/* Location */}
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F8EA]">
                  <FiMapPin
                    size={16}
                    className="text-[#6C7E32]"
                  />
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/40">
                    Location
                  </p>

                  <p className="mt-1 text-sm leading-5 text-white/75">
                    Bhubaneswar, Odisha, India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F8EA]">
                  <FiPhone
                    size={16}
                    className="text-[#6C7E32]"
                  />
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/40">
                    Phone
                  </p>

                  <p className="mt-1 text-sm text-white/75">
                    +91 XXXXX XXXXX
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F8EA]">
                  <FiMail
                    size={16}
                    className="text-[#6C7E32]"
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/40">
                    Email
                  </p>

                  <p className="mt-1 truncate text-sm text-white/75">
                    hello@welldigit.in
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
            NEWSLETTER / BRAND STRIP
        ================================================= */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C6A548]/15">
                <FiSun
                  size={17}
                  className="text-[#D6C36A]"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-white">
                  Natural choices, thoughtfully selected.
                </p>

                <p className="mt-1 text-xs leading-5 text-white/50">
                  Explore our latest collections and seasonal
                  offerings.
                </p>
              </div>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F8EA] px-5 py-2.5 text-xs font-semibold text-[#294536] transition hover:bg-white"
            >
              Explore Shop
              <FiArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM BAR
      ===================================================== */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/45">
            © {year} WellDigit. All Rights Reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-white/45">
            <FiSun
              size={12}
              className="text-[#C6A548]"
            />
            <span>Made with care for a more conscious future.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

