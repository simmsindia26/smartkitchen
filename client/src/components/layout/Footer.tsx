import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[hsl(var(--primary))] text-[hsl(var(--paper))] mt-20 paper-border border-x-0 border-b-0 shadow-paper">
      {/* Top Section */}
      <div className="container mx-auto px-4 py-16 grid gap-10 lg:grid-cols-4 md:grid-cols-2">
        {/* Brand */}
        <div className="space-y-5">
          <Link
            to="/"
            className="inline-block font-display font-black text-3xl tracking-tight text-[hsl(var(--paper))] bg-[hsl(var(--ink))] px-3 py-1 paper-border shadow-paper-sm"
          >
            Beyond Waste
          </Link>

          <p className="bg-[hsl(var(--paper))] text-[hsl(var(--ink))] p-4 paper-border shadow-paper-sm font-mono text-xs leading-relaxed">
            Transforming waste into beautiful, eco-friendly gifts that create a
            positive impact on our planet and inspire sustainable living.
          </p>

          <div className="flex gap-3">
            <a
              href="#"
              className="w-10 h-10 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] flex items-center justify-center paper-border shadow-paper-sm hover:bg-[hsl(var(--mustard))] transition-colors"
              aria-label="Facebook"
            >
              <FiFacebook className="w-5 h-5" />
            </a>

            <a
              href="#"
              className="w-10 h-10 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] flex items-center justify-center paper-border shadow-paper-sm hover:bg-[hsl(var(--mustard))] transition-colors"
              aria-label="Instagram"
            >
              <FiInstagram className="w-5 h-5" />
            </a>

            <a
              href="#"
              className="w-10 h-10 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] flex items-center justify-center paper-border shadow-paper-sm hover:bg-[hsl(var(--mustard))] transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Shop */}
        <div>
          <h3 className="inline-block font-mono font-bold text-sm uppercase tracking-wider text-[hsl(var(--ink))] bg-[hsl(var(--mustard))] px-3 py-1 paper-border shadow-paper-sm mb-5">
            Shop
          </h3>

          <ul className="space-y-2.5 font-mono text-xs uppercase tracking-wider">
            <li>
              <Link
                to="/shop"
                className="inline-block text-[hsl(var(--paper))] hover:text-[hsl(var(--mustard))] transition-colors"
              >
                All Products
              </Link>
            </li>

            <li>
              <Link
                to="/festivals"
                className="inline-block text-[hsl(var(--paper))] hover:text-[hsl(var(--mustard))] transition-colors"
              >
                Festival Collection
              </Link>
            </li>

            <li>
              <Link
                to="/events"
                className="inline-block text-[hsl(var(--paper))] hover:text-[hsl(var(--mustard))] transition-colors"
              >
                Events
              </Link>
            </li>

            <li>
              <Link
                to="/blogs"
                className="inline-block text-[hsl(var(--paper))] hover:text-[hsl(var(--mustard))] transition-colors"
              >
                Blogs
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="inline-block text-[hsl(var(--paper))] hover:text-[hsl(var(--mustard))] transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="inline-block font-mono font-bold text-sm uppercase tracking-wider text-[hsl(var(--paper))] bg-[hsl(var(--ink))] px-3 py-1 paper-border shadow-paper-sm mb-5">
            Company
          </h3>

          <ul className="space-y-2.5 font-mono text-xs uppercase tracking-wider">
            <li>
              <Link
                to="/about"
                className="inline-block text-[hsl(var(--paper))] hover:text-[hsl(var(--mustard))] transition-colors"
              >
                About Us
              </Link>
            </li>

            <li>
              <Link
                to="/privacy-policy"
                className="inline-block text-[hsl(var(--paper))] hover:text-[hsl(var(--mustard))] transition-colors"
              >
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link
                to="/terms-conditions"
                className="inline-block text-[hsl(var(--paper))] hover:text-[hsl(var(--mustard))] transition-colors"
              >
                Terms & Conditions
              </Link>
            </li>

            <li>
              <Link
                to="/refund-policy"
                className="inline-block text-[hsl(var(--paper))] hover:text-[hsl(var(--mustard))] transition-colors"
              >
                Refund Policy
              </Link>
            </li>

            <li>
              <Link
                to="/shipping-policy"
                className="inline-block text-[hsl(var(--paper))] hover:text-[hsl(var(--mustard))] transition-colors"
              >
                Shipping Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="inline-block font-mono font-bold text-sm uppercase tracking-wider text-[hsl(var(--paper))] bg-[hsl(var(--accent))] px-3 py-1 paper-border shadow-paper-sm mb-5">
            Contact
          </h3>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-start gap-3 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] p-2.5 paper-border shadow-paper-sm">
              <FiMapPin size={18} className="mt-0.5 shrink-0 text-[hsl(var(--accent))]" />
              <p>Bhubaneswar, Odisha, India</p>
            </div>

            <div className="flex items-center gap-3 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] p-2.5 paper-border shadow-paper-sm">
              <FiPhone size={18} className="shrink-0 text-[hsl(var(--primary))]" />
              <p>+91 XXXXX XXXXX</p>
            </div>

            <div className="flex items-center gap-3 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] p-2.5 paper-border shadow-paper-sm">
              <FiMail size={18} className="shrink-0 text-[hsl(var(--primary))]" />
              <p>hello@beyondwaste.in</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-[hsl(var(--paper))/0.2]">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-xs uppercase tracking-wider text-[hsl(var(--paper))/0.8]">
          <p>© {year} Beyond Waste. All Rights Reserved.</p>
          <p className="inline-block bg-[hsl(var(--clay))] text-[hsl(var(--ink))] px-3 py-1 paper-border shadow-paper-sm font-bold">
            Made with 🌱 for a Sustainable Future.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;