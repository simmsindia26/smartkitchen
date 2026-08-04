import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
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
  FiSettings,
} from "react-icons/fi";

import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "Festivals", path: "/festivals" },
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
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadCartCount();

      const handleCartUpdate = () => {
        loadCartCount();
      };

      window.addEventListener("cartUpdated", handleCartUpdate);
      return () => {
        window.removeEventListener("cartUpdated", handleCartUpdate);
      };
    } else {
      setCartCount(0);
    }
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

  const loadCartCount = async () => {
    try {
      const res = await api.get("/cart");
      const items = res.data?.data?.items || res.data?.items || [];
      const total = items.reduce(
        (sum: number, item: any) => sum + item.quantity,
        0
      );
      setCartCount(total);
    } catch (err) {
      console.error("Error loading cart count:", err);
    }
  };

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate("/login");
  };

  const initials = user
    ? `${user.firstName?.charAt(0) || ""}${user.lastName?.charAt(0) || ""}`
    : "";

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[hsl(var(--paper))]/95 backdrop-blur-md border-b-2 border-[hsl(var(--ink))] shadow-paper-sm py-4"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4 max-w-7xl">
          {/* Brand / Logo */}
          <Link
            to="/"
            className="flex items-center group bg-[hsl(var(--paper))] p-1.5 paper-border shadow-paper-sm transition-transform hover:-translate-y-0.5"
          >
            {!logoError ? (
              <img
                src="/logo.png"
                alt="Beyond Waste Logo"
                onError={() => setLogoError(true)}
                className="h-9 w-auto object-contain"
              />
            ) : (
              <span
                className="text-lg font-black tracking-tight text-[hsl(var(--ink))] px-2"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                Beyond Waste
              </span>
            )}
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[hsl(var(--paper))] px-4 py-1.5 paper-border shadow-paper-sm">
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-all paper-border ${
                    isActive
                      ? "bg-[hsl(var(--primary))] text-[hsl(var(--paper))] shadow-paper-sm translate-x-[1px] translate-y-[1px]"
                      : "bg-transparent text-[hsl(var(--ink))] border-transparent hover:bg-[hsl(var(--mustard))]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Search Icon */}
            <button
              onClick={() => navigate("/shop")}
              aria-label="Search Products"
              className="p-2.5 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] paper-border shadow-paper-sm hover:bg-[hsl(var(--mustard))] transition-transform hover:-translate-y-0.5"
            >
              <FiSearch size={18} />
            </button>

            {/* Cart Icon */}
            <Link
              to="/cart"
              aria-label="View Shopping Cart"
              className="relative p-2.5 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] paper-border shadow-paper-sm hover:bg-[hsl(var(--mustard))] transition-transform hover:-translate-y-0.5"
            >
              <FiShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center bg-[hsl(var(--accent))] text-[10px] font-mono font-bold text-[hsl(var(--paper))] paper-border shadow-paper-sm">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Auth Buttons or Menu */}
            {!loading && !isAuthenticated ? (
              <div className="flex items-center gap-2 ml-1">
                <Link
                  to="/login"
                  className="px-4 py-2 bg-[hsl(var(--paper))] text-xs font-mono font-bold uppercase text-[hsl(var(--ink))] paper-border shadow-paper-sm hover:bg-[hsl(var(--mustard))] transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-[hsl(var(--primary))] text-xs font-mono font-bold uppercase text-[hsl(var(--paper))] paper-border shadow-paper-sm hover:opacity-90 transition"
                >
                  Register
                </Link>
              </div>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setProfileOpen(!profileOpen);
                  }}
                  className="flex items-center gap-2 bg-[hsl(var(--paper))] paper-border px-3 py-1.5 shadow-paper-sm hover:bg-[hsl(var(--mustard))] transition"
                >
                  {user?.avatar?.url ? (
                    <img
                      src={user.avatar.url}
                      alt={user?.firstName || "User profile"}
                      className="h-6 w-6 object-cover paper-border"
                    />
                  ) : (
                    <div className="flex h-6 w-6 items-center justify-center bg-[hsl(var(--primary))] text-[hsl(var(--paper))] font-mono font-bold text-xs">
                      {initials || <FiUser size={14} />}
                    </div>
                  )}
                  <span className="font-mono text-xs font-bold uppercase text-[hsl(var(--ink))] max-w-[100px] truncate">
                    {user?.firstName || "Account"}
                  </span>
                  <FiChevronDown className="h-4 w-4" />
                </button>

                {/* Profile Dropdown Menu */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-[hsl(var(--paper))] paper-border shadow-paper py-2 z-50 font-mono text-xs">
                    <div className="px-4 py-2.5 border-b-2 border-[hsl(var(--ink))] bg-[hsl(var(--background))]">
                      <p className="text-[10px] text-gray-500 uppercase">Signed in as</p>
                      <p className="font-bold text-[hsl(var(--ink))] truncate">
                        {user?.email}
                      </p>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-[hsl(var(--ink))] hover:bg-[hsl(var(--mustard))] transition"
                    >
                      <FiUser className="h-4 w-4" /> My Profile
                    </Link>
                    <Link
                      to="/profile/orders"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-[hsl(var(--ink))] hover:bg-[hsl(var(--mustard))] transition"
                    >
                      <FiPackage className="h-4 w-4" /> My Orders
                    </Link>
                    <Link
                      to="/wishlist"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-[hsl(var(--ink))] hover:bg-[hsl(var(--mustard))] transition"
                    >
                      <FiHeart className="h-4 w-4" /> Wishlist
                    </Link>
                    <Link
                      to="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-[hsl(var(--ink))] hover:bg-[hsl(var(--mustard))] transition"
                    >
                      <FiSettings className="h-4 w-4" /> Settings
                    </Link>

                    <div className="my-1 border-t border-[hsl(var(--ink))]" />

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 px-4 py-2.5 font-bold text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--paper))] transition text-left"
                    >
                      <FiLogOut className="h-4 w-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Actions Header */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/cart"
              className="relative p-2 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] paper-border shadow-paper-sm"
            >
              <FiShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center bg-[hsl(var(--accent))] text-[9px] font-mono font-bold text-[hsl(var(--paper))]">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] paper-border shadow-paper-sm"
              aria-label="Open Mobile Menu"
            >
              <FiMenu size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-300 ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Backdrop Overlay */}
        <div
          className="absolute inset-0 bg-[hsl(var(--ink))]/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer Panel */}
        <div
          className={`absolute right-0 top-0 h-full w-80 bg-[hsl(var(--paper))] paper-border border-y-0 border-r-0 shadow-paper transition-transform duration-300 flex flex-col ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b-2 border-[hsl(var(--ink))] p-5">
            {!logoError ? (
              <img src="/logo.png" alt="Logo" className="h-8 w-auto object-contain" />
            ) : (
              <span
                className="font-black text-base text-[hsl(var(--ink))]"
                style={{ fontFamily: "Fraunces, serif" }}
              >
                Beyond Waste
              </span>
            )}
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 bg-[hsl(var(--paper))] paper-border text-[hsl(var(--ink))] shadow-paper-sm"
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-col p-5 overflow-y-auto space-y-2 font-mono text-xs uppercase tracking-wider">
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 font-bold transition paper-border ${
                    isActive
                      ? "bg-[hsl(var(--primary))] text-[hsl(var(--paper))] shadow-paper-sm"
                      : "bg-[hsl(var(--paper))] text-[hsl(var(--ink))] hover:bg-[hsl(var(--mustard))]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex-1" />

          {/* Mobile Footer User Section */}
          <div className="border-t-2 border-[hsl(var(--ink))] p-5 bg-[hsl(var(--background))] font-mono">
            {!loading && !isAuthenticated ? (
              <div className="space-y-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 font-bold text-xs uppercase bg-[hsl(var(--paper))] text-[hsl(var(--ink))] paper-border shadow-paper-sm"
                >
                  <FiUser /> Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 font-bold text-xs uppercase bg-[hsl(var(--primary))] text-[hsl(var(--paper))] paper-border shadow-paper-sm"
                >
                  Register
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-[hsl(var(--paper))] paper-border p-3 shadow-paper-sm">
                  {user?.avatar?.url ? (
                    <img
                      src={user.avatar.url}
                      className="h-8 w-8 object-cover paper-border"
                      alt=""
                    />
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center bg-[hsl(var(--primary))] font-bold text-[hsl(var(--paper))] text-xs paper-border">
                      {initials || <FiUser />}
                    </div>
                  )}
                  <div className="overflow-hidden">
                    <h4 className="font-bold text-xs text-[hsl(var(--ink))] truncate">
                      {user?.firstName} {user?.lastName}
                    </h4>
                    <p className="text-[10px] text-gray-500 truncate">{user?.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <Link
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] py-2.5 font-bold uppercase paper-border shadow-paper-sm"
                  >
                    <FiUser /> Profile
                  </Link>
                  <Link
                    to="/profile/orders"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] py-2.5 font-bold uppercase paper-border shadow-paper-sm"
                  >
                    <FiPackage /> Orders
                  </Link>
                </div>

                <button
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 bg-[hsl(var(--accent))] py-3 font-bold uppercase text-[hsl(var(--paper))] paper-border shadow-paper-sm text-xs"
                >
                  <FiLogOut /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;