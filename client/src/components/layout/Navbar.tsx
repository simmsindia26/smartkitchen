import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiShoppingCart,
  FiUser,
  FiSearch,
  FiChevronDown,
  FiLogOut,
  FiPackage,
  FiHeart,
} from "react-icons/fi";

import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "Book Services", path: "/book-service" },
  { name: "Events", path: "/events" },
  { name: "Blogs", path: "/blogs" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated, loading } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Search
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Smooth body scroll lock for mobile menu
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const loadCartCount = async () => {
    try {
      const res = await api.get("/cart");
      const items = res.data?.data?.items || res.data?.items || [];

      const total = items.reduce(
        (acc: number, item: any) => acc + (item.quantity || 1),
        0
      );

      setCartCount(total);
    } catch (error) {
      console.error("Error loading cart count:", error);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      setCartCount(0);
      return;
    }

    loadCartCount();

    const handleCartUpdate = () => loadCartCount();

    window.addEventListener("cartUpdated", handleCartUpdate);

    return () => window.removeEventListener("cartUpdated", handleCartUpdate);
  }, [isAuthenticated]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    window.addEventListener("click", handleClick);

    return () => window.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMobileOpen(false);
    navigate("/login");
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!searchQuery.trim()) return;

    navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="w-full bg-[#0E1013]/95 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.6)] relative z-40 transition-colors">
      <div className="mx-auto flex h-16 sm:h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* WIDE RECTANGULAR LOGO */}
        <Link
          to="/"
          className="group flex items-center transition-transform hover:scale-[1.02]"
          aria-label="Smart Kitchen Home"
        >
          <img
            src="/logo.png"
            alt="Smart Kitchen"
            className="h-10 sm:h-12 w-auto max-w-[180px] object-contain"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-1 xl:gap-1.5 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "rounded-full bg-[#1E352B] border border-[#2E4F41] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_0_15px_rgba(30,53,43,0.5)] transition-all"
                  : "rounded-full px-3.5 py-1.5 text-xs font-medium text-gray-300 transition-colors hover:bg-white/[0.08] hover:text-white"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT ACTION BUTTONS */}
        <div className="flex items-center gap-2 sm:gap-2.5">

          {/* Search Button */}
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
            className="flex h-9 w-9 sm:h-9.5 sm:w-9.5 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-gray-200 backdrop-blur-md shadow-xs transition hover:bg-white/[0.12] hover:border-white/30 hover:text-white"
          >
            <FiSearch size={16} />
          </button>

          {/* Cart Button */}
          <Link
            to="/cart"
            aria-label="Shopping Cart"
            className="relative flex h-9 w-9 sm:h-9.5 sm:w-9.5 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-gray-200 backdrop-blur-md shadow-xs transition hover:bg-white/[0.12] hover:border-white/30 hover:text-white"
          >
            <FiShoppingCart size={16} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#E59819] px-1 text-[9.5px] font-bold text-black shadow-md shadow-[#E59819]/40">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* DESKTOP AUTH */}
          {!loading && (
            <>
              {isAuthenticated ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-2 pr-3 text-xs font-semibold text-gray-200 backdrop-blur-md shadow-xs transition hover:bg-white/[0.12] hover:border-white/30 hover:text-white"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1E352B] text-white font-bold text-xs ring-1 ring-white/20">
                      {user?.firstName
                        ? user.firstName.charAt(0).toUpperCase()
                        : <FiUser size={13} />}
                    </div>

                    <span className="max-w-[80px] truncate sm:max-w-[100px]">
                      {user?.firstName || "Account"}
                    </span>

                    <FiChevronDown
                      size={14}
                      className={`text-gray-400 transition-transform ${
                        profileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-white/10 bg-[#16181D] p-2 text-white shadow-2xl backdrop-blur-2xl z-50">
                      <div className="border-b border-white/[0.08] p-3">
                        <p className="truncate text-xs font-bold text-white">
                          {user?.firstName} {user?.lastName}
                        </p>

                        <p className="truncate text-[11px] text-gray-400">
                          {user?.email}
                        </p>
                      </div>

                      <div className="py-1">
                        <Link
                          to="/profile"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-gray-200 transition hover:bg-white/[0.08] hover:text-[#E59819]"
                        >
                          <FiUser size={14} /> My Profile
                        </Link>

                        <Link
                          to="/profile/orders"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-gray-200 transition hover:bg-white/[0.08] hover:text-[#E59819]"
                        >
                          <FiPackage size={14} /> My Orders
                        </Link>

                        <Link
                          to="/wishlist"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-gray-200 transition hover:bg-white/[0.08] hover:text-[#E59819]"
                        >
                          <FiHeart size={14} /> Wishlist
                        </Link>
                      </div>

                      <div className="border-t border-white/[0.08] pt-1">
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/10"
                        >
                          <FiLogOut size={14} /> Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    to="/login"
                    className="rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold text-gray-200 backdrop-blur-md shadow-xs transition hover:bg-white/[0.12] hover:border-white/40 hover:text-white"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="rounded-full bg-[#1E352B] border border-[#2E4F41] px-4 py-1.5 text-xs font-semibold text-white shadow-[0_0_15px_rgba(30,53,43,0.4)] transition hover:bg-[#254235]"
                  >
                    Register
                  </Link>
                </div>
              )}
            </>
          )}

          {/* MOBILE HAMBURGER BUTTON */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 sm:h-9.5 sm:w-9.5 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-gray-200 backdrop-blur-md shadow-xs transition hover:bg-white/[0.12] active:scale-95 lg:hidden"
          >
            {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {/* SEARCH BAR DRAWER */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0E1013]/98 px-4 py-3 backdrop-blur-2xl shadow-xl"
          >
            <form onSubmit={handleSearchSubmit} className="mx-auto max-w-2xl">
              <div className="relative flex items-center">
                <FiSearch className="absolute left-4 h-4 w-4 text-gray-400" />

                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products and services..."
                  className="w-full rounded-full border border-white/15 bg-white/[0.06] py-2.5 pl-11 pr-24 text-xs sm:text-sm text-white placeholder-gray-400 transition focus:border-[#2E4F41] focus:bg-white/[0.1] focus:outline-none focus:ring-1 focus:ring-[#2E4F41]"
                />

                <button
                  type="submit"
                  className="absolute right-1.5 rounded-full bg-[#1E352B] px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#254235]"
                >
                  Search
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE SIDEBAR DRAWER */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <div className="fixed inset-0 z-[9999] lg:hidden">

                {/* Backdrop Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setMobileOpen(false)}
                  className="fixed inset-0 bg-black/80 backdrop-blur-sm"
                  aria-hidden="true"
                />

                {/* Side Drawer */}
                <motion.aside
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                  className="fixed inset-y-0 right-0 z-[10000] flex h-full w-[85%] max-w-[320px] flex-col justify-between border-l border-white/10 bg-[#0E1013] p-5 sm:p-6 shadow-2xl overflow-y-auto"
                >
                  {/* Drawer Top Header */}
                  <div>
                    <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">

                      {/* WIDE LOGO */}
                      <Link
                        to="/"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center"
                      >
                        <img
                          src="/logo.png"
                          alt="Smart Kitchen"
                          className="h-9 w-auto max-w-[160px] object-contain"
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setMobileOpen(false)}
                        aria-label="Close menu"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-gray-300 hover:bg-white/[0.12] hover:text-white transition"
                      >
                        <FiX size={18} />
                      </button>
                    </div>

                    {/* Nav Links */}
                    <nav className="mt-5 flex flex-col space-y-1.5">
                      {navLinks.map((link) => (
                        <NavLink
                          key={link.name}
                          to={link.path}
                          onClick={() => setMobileOpen(false)}
                          className={({ isActive }) =>
                            isActive
                              ? "flex items-center justify-between rounded-xl bg-[#1E352B] border border-[#2E4F41] px-4 py-3 text-sm font-semibold text-white shadow-sm"
                              : "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-gray-300 hover:bg-white/[0.06] hover:text-white transition"
                          }
                        >
                          <span>{link.name}</span>
                        </NavLink>
                      ))}
                    </nav>
                  </div>

                  {/* Drawer Bottom Actions */}
                  <div className="pt-5 border-t border-white/[0.08] mt-6">
                    {isAuthenticated ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3 border border-white/10">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E352B] text-white font-bold text-sm ring-1 ring-white/20">
                            {user?.firstName
                              ? user.firstName.charAt(0).toUpperCase()
                              : <FiUser size={16} />}
                          </div>

                          <div className="overflow-hidden">
                            <p className="truncate text-xs font-bold text-white">
                              {user?.firstName} {user?.lastName}
                            </p>

                            <p className="truncate text-[11px] text-gray-400">
                              {user?.email}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <Link
                            to="/profile"
                            onClick={() => setMobileOpen(false)}
                            className="rounded-xl border border-white/15 bg-white/[0.06] py-2 text-center text-xs font-semibold text-gray-200 hover:bg-white/[0.1]"
                          >
                            Profile
                          </Link>

                          <button
                            type="button"
                            onClick={handleLogout}
                            className="rounded-xl border border-red-500/20 bg-red-500/10 py-2 text-center text-xs font-semibold text-red-400 hover:bg-red-500/20"
                          >
                            Logout
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2.5">
                        <Link
                          to="/login"
                          onClick={() => setMobileOpen(false)}
                          className="w-full rounded-full border border-white/15 bg-white/[0.06] py-2.5 text-center text-xs font-semibold text-gray-200 shadow-xs hover:bg-white/[0.1] hover:text-white transition"
                        >
                          Login
                        </Link>

                        <Link
                          to="/register"
                          onClick={() => setMobileOpen(false)}
                          className="w-full rounded-full bg-[#1E352B] border border-[#2E4F41] py-2.5 text-center text-xs font-semibold text-white shadow-xs hover:bg-[#254235] transition"
                        >
                          Register
                        </Link>
                      </div>
                    )}
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

export default Navbar;