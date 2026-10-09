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
  FiSun,
} from "react-icons/fi";

import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
    { name: "Book Services", path: "/book-service" },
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

  /* ============================================================
     SCROLL STATE
  ============================================================ */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ============================================================
     CART COUNT
  ============================================================ */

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

  /* ============================================================
     CLOSE PROFILE DROPDOWN
  ============================================================ */

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("click", handleClick);
    };
  }, []);

  /* ============================================================
     LOAD CART COUNT
  ============================================================ */

  const loadCartCount = async () => {
    try {
      const res = await api.get("/cart");

      const items =
        res.data?.data?.items ||
        res.data?.items ||
        [];

      const total = items.reduce(
        (sum: number, item: any) =>
          sum + Number(item.quantity || 0),
        0
      );

      setCartCount(total);
    } catch (error) {
      console.error("Error loading cart count:", error);
    }
  };

  /* ============================================================
     LOGOUT
  ============================================================ */

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMobileOpen(false);
    navigate("/login");
  };

  /* ============================================================
     USER INITIALS
  ============================================================ */

  const initials = user
    ? `${user.firstName?.charAt(0) || ""}${user.lastName?.charAt(0) || ""}`
    : "";

  return (
    <>
      {/* ============================================================
          NAVBAR
      ============================================================ */}

      <header
        className={`
          fixed left-0 top-0 z-50 w-full
          transition-all duration-500
          ${
            scrolled
              ? `
                border-b border-white/30
                bg-white/45
                py-3
                shadow-[0_8px_35px_rgba(0,0,0,0.08)]
                backdrop-blur-2xl
                backdrop-saturate-150
              `
              : `
                border-b border-white/20
                bg-white/15
                py-4
                backdrop-blur-xl
                backdrop-saturate-150
              `
          }
        `}
      >
        {/* Soft glass highlight */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent" />

        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* ==========================================================
              LOGO
          ========================================================== */}

          <Link
            to="/"
            className="group flex items-center"
          >
            {!logoError ? (
              <img
                src="/logo.png"
                alt="WellDigit"
                onError={() => setLogoError(true)}
                className="
                  h-14 w-auto
                  object-contain
                  drop-shadow-[0_3px_10px_rgba(0,0,0,0.08)]
                  transition-transform duration-300
                  group-hover:scale-[1.02]
                  sm:h-16
                  lg:h-18
                "
              />
            ) : (
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#294536] shadow-lg">
                  <FiSun
                    size={17}
                    className="text-[#F7E8A7]"
                  />
                </div>

                <span className="font-display text-xl font-semibold tracking-tight text-[#294536]">
                  WellDigit
                </span>
              </div>
            )}
          </Link>

          {/* ==========================================================
              DESKTOP NAVIGATION
          ========================================================== */}

          <nav
            className="
              hidden
              items-center
              gap-1
              rounded-full
              border border-white/40
              bg-white/20
              px-2
              py-1.5
              shadow-[0_8px_30px_rgba(0,0,0,0.06)]
              backdrop-blur-2xl
              backdrop-saturate-150
              lg:flex
            "
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `
                    rounded-full
                    px-3.5
                    py-2
                    text-xs
                    font-medium
                    transition-all
                    duration-300
                    ${
                      isActive
                        ? `
                          bg-[#294536]
                          text-white
                          shadow-[0_5px_15px_rgba(41,69,54,0.22)]
                        `
                        : `
                          text-[#294536]
                          hover:bg-white/45
                          hover:text-[#294536]
                        `
                    }
                  `
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* ==========================================================
              DESKTOP ACTIONS
          ========================================================== */}

          <div className="hidden items-center gap-2 lg:flex">

            {/* Search */}
            <button
              onClick={() => navigate("/shop")}
              aria-label="Search Products"
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-white/40
                bg-white/25
                text-[#294536]
                shadow-[0_5px_20px_rgba(0,0,0,0.05)]
                backdrop-blur-xl
                transition-all duration-300
                hover:border-white/60
                hover:bg-white/50
                hover:shadow-lg
              "
            >
              <FiSearch size={17} />
            </button>

            {/* Cart */}
            <Link
              to="/cart"
              aria-label="View Shopping Cart"
              className="
                relative
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-white/40
                bg-white/25
                text-[#294536]
                shadow-[0_5px_20px_rgba(0,0,0,0.05)]
                backdrop-blur-xl
                transition-all duration-300
                hover:border-white/60
                hover:bg-white/50
                hover:shadow-lg
              "
            >
              <FiShoppingCart size={17} />

              {cartCount > 0 && (
                <span
                  className="
                    absolute
                    -right-1.5
                    -top-1.5
                    flex
                    h-5
                    min-w-5
                    items-center
                    justify-center
                    rounded-full
                    bg-[#C6A548]
                    px-1
                    text-[9px]
                    font-bold
                    text-white
                    shadow-md
                  "
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {/* Authentication */}
            {!loading && !isAuthenticated ? (
              <div className="ml-1 flex items-center gap-2">

                <Link
                  to="/login"
                  className="
                    rounded-full
                    border border-[#294536]/50
                    bg-white/20
                    px-4
                    py-2
                    text-xs
                    font-semibold
                    text-[#294536]
                    backdrop-blur-xl
                    transition-all duration-300
                    hover:bg-white/50
                  "
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="
                    rounded-full
                    bg-[#294536]
                    px-4
                    py-2
                    text-xs
                    font-semibold
                    text-white
                    shadow-[0_5px_18px_rgba(41,69,54,0.22)]
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:bg-[#20392B]
                  "
                >
                  Register
                </Link>

              </div>
            ) : (
              /* ========================================================
                 PROFILE DROPDOWN
              ======================================================== */

              <div
                className="relative ml-1"
                ref={dropdownRef}
              >
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    setProfileOpen((prev) => !prev);
                  }}
                  className={`
                    flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    px-2
                    py-1.5
                    backdrop-blur-xl
                    transition-all
                    ${
                      profileOpen
                        ? "border-white/60 bg-white/50"
                        : "border-white/40 bg-white/25 hover:bg-white/45"
                    }
                  `}
                >
                  {user?.avatar?.url ? (
                    <img
                      src={user.avatar.url}
                      alt={user?.firstName || "User profile"}
                      className="h-7 w-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#294536] text-[10px] font-semibold text-white">
                      {initials || <FiUser size={14} />}
                    </div>
                  )}

                  <span className="max-w-[90px] truncate text-xs font-semibold text-[#294536]">
                    {user?.firstName || "Account"}
                  </span>

                  <FiChevronDown
                    className={`
                      h-3.5 w-3.5
                      text-[#737A70]
                      transition-transform
                      ${
                        profileOpen
                          ? "rotate-180"
                          : ""
                      }
                    `}
                  />
                </button>

                {/* Profile Dropdown */}
                {profileOpen && (
                  <div
                    className="
                      absolute
                      right-0
                      mt-3
                      w-64
                      overflow-hidden
                      rounded-2xl
                      border border-white/50
                      bg-white/70
                      shadow-[0_20px_60px_rgba(0,0,0,0.14)]
                      backdrop-blur-2xl
                      backdrop-saturate-150
                    "
                  >
                    {/* Account Header */}
                    <div className="border-b border-white/40 bg-[#F5F8EA]/70 px-4 py-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#858B7E]">
                        Signed in as
                      </p>

                      <p className="mt-1 truncate text-sm font-medium text-[#294536]">
                        {user?.email}
                      </p>
                    </div>

                    {/* Links */}
                    <div className="p-2">

                      <Link
                        to="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="
                          flex items-center gap-3
                          rounded-xl
                          px-3 py-2.5
                          text-sm
                          text-[#596052]
                          transition
                          hover:bg-white/60
                          hover:text-[#294536]
                        "
                      >
                        <FiUser
                          size={16}
                          className="text-[#6C7E32]"
                        />
                        My Profile
                      </Link>

                      <Link
                        to="/profile/orders"
                        onClick={() => setProfileOpen(false)}
                        className="
                          flex items-center gap-3
                          rounded-xl
                          px-3 py-2.5
                          text-sm
                          text-[#596052]
                          transition
                          hover:bg-white/60
                          hover:text-[#294536]
                        "
                      >
                        <FiPackage
                          size={16}
                          className="text-[#6C7E32]"
                        />
                        My Orders
                      </Link>

                      <Link
                        to="/wishlist"
                        onClick={() => setProfileOpen(false)}
                        className="
                          flex items-center gap-3
                          rounded-xl
                          px-3 py-2.5
                          text-sm
                          text-[#596052]
                          transition
                          hover:bg-white/60
                          hover:text-[#294536]
                        "
                      >
                        <FiHeart
                          size={16}
                          className="text-[#6C7E32]"
                        />
                        Wishlist
                      </Link>

                      <Link
                        to="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="
                          flex items-center gap-3
                          rounded-xl
                          px-3 py-2.5
                          text-sm
                          text-[#596052]
                          transition
                          hover:bg-white/60
                          hover:text-[#294536]
                        "
                      >
                        <FiSettings
                          size={16}
                          className="text-[#6C7E32]"
                        />
                        Settings
                      </Link>

                    </div>

                    {/* Logout */}
                    <div className="border-t border-white/40 p-2">
                      <button
                        onClick={handleLogout}
                        className="
                          flex w-full
                          items-center gap-3
                          rounded-xl
                          px-3 py-2.5
                          text-left
                          text-sm
                          font-medium
                          text-[#A35B45]
                          transition
                          hover:bg-[#FCF0EB]/80
                        "
                      >
                        <FiLogOut size={16} />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ==========================================================
              MOBILE ACTIONS
          ========================================================== */}

          <div className="flex items-center gap-2 lg:hidden">

            {/* Mobile Cart */}
            <Link
              to="/cart"
              aria-label="View Shopping Cart"
              className="
                relative
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-white/50
                bg-white/35
                text-[#294536]
                shadow-sm
                backdrop-blur-xl
              "
            >
              <FiShoppingCart size={17} />

              {cartCount > 0 && (
                <span
                  className="
                    absolute
                    -right-1
                    -top-1
                    flex
                    h-4
                    min-w-4
                    items-center
                    justify-center
                    rounded-full
                    bg-[#C6A548]
                    px-1
                    text-[8px]
                    font-bold
                    text-white
                  "
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open Mobile Menu"
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                bg-[#294536]
                text-white
                shadow-[0_5px_20px_rgba(41,69,54,0.25)]
              "
            >
              <FiMenu size={19} />
            </button>

          </div>
        </div>
      </header>

      {/* ============================================================
          MOBILE DRAWER
      ============================================================ */}

      <div
        className={`
          fixed inset-0 z-[100]
          transition-all duration-300
          ${
            mobileOpen
              ? "visible opacity-100"
              : "invisible opacity-0"
          }
        `}
      >
        {/* Backdrop */}
        <div
          className="
            absolute inset-0
            bg-[#294536]/35
            backdrop-blur-md
          "
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`
            absolute
            right-0
            top-0
            flex
            h-full
            w-[min(88vw,360px)]
            flex-col
            border-l
            border-white/40
            bg-white/75
            shadow-[-15px_0_60px_rgba(0,0,0,0.14)]
            backdrop-blur-2xl
            backdrop-saturate-150
            transition-transform
            duration-300
            ${
              mobileOpen
                ? "translate-x-0"
                : "translate-x-full"
            }
          `}
        >

          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-white/50 px-5 py-4">

            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
            >
              {!logoError ? (
                <img
                  src="/logo.png"
                  alt="WellDigit"
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#294536]">
                    <FiSun
                      size={15}
                      className="text-[#F7E8A7]"
                    />
                  </div>

                  <span className="font-display text-lg font-semibold text-[#294536]">
                    WellDigit
                  </span>
                </div>
              )}
            </Link>

            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close Mobile Menu"
              className="
                flex h-9 w-9
                items-center justify-center
                rounded-full
                border border-white/50
                bg-white/40
                text-[#294536]
                backdrop-blur-xl
              "
            >
              <FiX size={18} />
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex flex-1 flex-col overflow-y-auto px-4 py-5">

            <div className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#858B7E]">
              Navigation
            </div>

            <div className="space-y-1">
              {navLinks.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `
                      flex
                      items-center
                      justify-between
                      rounded-xl
                      px-4
                      py-3.5
                      text-sm
                      font-medium
                      transition
                      ${
                        isActive
                          ? "bg-[#294536] text-white shadow-md"
                          : "text-[#596052] hover:bg-white/60 hover:text-[#294536]"
                      }
                    `
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.name}</span>

                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C6A548]" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Mobile Quick Actions */}
            <div className="mt-6 border-t border-white/50 pt-5">

              <div className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#858B7E]">
                Quick Access
              </div>

              <div className="grid grid-cols-2 gap-2">

                <Link
                  to="/shop"
                  onClick={() => setMobileOpen(false)}
                  className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border border-white/50
                    bg-white/40
                    py-3
                    text-xs
                    font-medium
                    text-[#294536]
                    backdrop-blur-xl
                  "
                >
                  <FiSearch size={15} />
                  Search
                </Link>

                <Link
                  to="/cart"
                  onClick={() => setMobileOpen(false)}
                  className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border border-white/50
                    bg-white/40
                    py-3
                    text-xs
                    font-medium
                    text-[#294536]
                    backdrop-blur-xl
                  "
                >
                  <FiShoppingCart size={15} />
                  Cart

                  {cartCount > 0 && (
                    <span className="rounded-full bg-[#C6A548] px-1.5 py-0.5 text-[9px] text-white">
                      {cartCount}
                    </span>
                  )}
                </Link>

              </div>
            </div>
          </nav>

          {/* ========================================================
              MOBILE USER FOOTER
          ======================================================== */}

          <div className="border-t border-white/50 bg-white/30 p-4 backdrop-blur-xl">

            {!loading && !isAuthenticated ? (
              <div className="grid grid-cols-2 gap-2">

                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border border-[#294536]/50
                    bg-white/30
                    py-3
                    text-xs
                    font-semibold
                    text-[#294536]
                    backdrop-blur-xl
                    transition
                    hover:bg-white/60
                  "
                >
                  <FiUser size={15} />
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="
                    flex
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#294536]
                    py-3
                    text-xs
                    font-semibold
                    text-white
                    shadow-md
                  "
                >
                  Register
                </Link>

              </div>
            ) : (
              <div className="space-y-3">

                {/* User Info */}
                <div className="flex items-center gap-3 rounded-xl border border-white/40 bg-white/40 p-3 backdrop-blur-xl">

                  {user?.avatar?.url ? (
                    <img
                      src={user.avatar.url}
                      className="h-10 w-10 rounded-full object-cover"
                      alt=""
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#294536] text-xs font-semibold text-white">
                      {initials || <FiUser />}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h4 className="truncate text-sm font-semibold text-[#294536]">
                      {user?.firstName}{" "}
                      {user?.lastName}
                    </h4>

                    <p className="truncate text-xs text-[#858B7E]">
                      {user?.email}
                    </p>
                  </div>
                </div>

                {/* Profile Actions */}
                <div className="grid grid-cols-2 gap-2">

                  <Link
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="
                      flex
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      border border-white/50
                      bg-white/40
                      py-3
                      text-xs
                      font-semibold
                      text-[#294536]
                      backdrop-blur-xl
                    "
                  >
                    <FiUser size={15} />
                    Profile
                  </Link>

                  <Link
                    to="/profile/orders"
                    onClick={() => setMobileOpen(false)}
                    className="
                      flex
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      border border-white/50
                      bg-white/40
                      py-3
                      text-xs
                      font-semibold
                      text-[#294536]
                      backdrop-blur-xl
                    "
                  >
                    <FiPackage size={15} />
                    Orders
                  </Link>

                </div>

                <Link
                  to="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border border-white/50
                    bg-white/40
                    py-3
                    text-xs
                    font-semibold
                    text-[#596052]
                    backdrop-blur-xl
                  "
                >
                  <FiHeart size={15} />
                  Wishlist
                </Link>

                <button
                  onClick={handleLogout}
                  className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-[#FCF0EB]/80
                    py-3
                    text-xs
                    font-semibold
                    text-[#A35B45]
                    transition
                    hover:bg-[#F7E1D9]
                  "
                >
                  <FiLogOut size={15} />
                  Logout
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