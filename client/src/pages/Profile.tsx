import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiBox,
  FiMapPin,
  FiUser,
  FiLogOut,
  FiDownload,
  FiChevronRight,
  FiSun,
  FiTool,
} from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../services/api";

interface User {
  _id: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  email: string;
  phone?: string;
}

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await api.get("/auth/profile");
      setUser(res.data.data);
    } catch {
      toast.error("Unable to load profile");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  const displayName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`
      : user?.name || "User Account";

  return (
    <main className="min-h-screen bg-[#0C0D0E] text-white selection:bg-[#E59819] selection:text-black">
      <section className="container mx-auto px-4 py-10 sm:py-14 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* =========================================================
              SIDEBAR
          ========================================================= */}
          <aside className="space-y-5">
            {/* User Card */}
            <div className="rounded-2xl border border-white/10 bg-[#13151A]/90 backdrop-blur-xl p-6 text-center shadow-xl">
              {/* Avatar */}
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#1E352B] border border-[#2E4F41] text-2xl font-bold text-white shadow-[0_0_20px_rgba(30,53,43,0.5)]">
                {displayName.charAt(0).toUpperCase() || "?"}
              </div>

              <h2 className="mt-4 font-serif text-xl font-bold text-white">
                {displayName}
              </h2>

              <p className="mt-1 truncate text-xs text-gray-400">
                {user?.email || "Welcome to your account"}
              </p>

              {/* Decorative Accent */}
              <div className="mt-5 flex items-center justify-center gap-2">
                <span className="h-px w-8 bg-white/10" />
                <FiSun size={13} className="text-[#E59819]" />
                <span className="h-px w-8 bg-white/10" />
              </div>
            </div>

            {/* Navigation */}
            <nav className="rounded-2xl border border-white/10 bg-[#13151A]/90 backdrop-blur-xl p-2.5 shadow-xl">
              {/* Profile */}
              <div className="flex w-full items-center gap-3 rounded-xl bg-[#1E352B] border border-[#2E4F41] px-4 py-3.5 text-sm font-semibold text-white shadow-sm">
                <FiUser size={17} />
                <span>Profile</span>
              </div>

              {/* Orders */}
              <Link
                to="/profile/orders"
                className="group mt-1 flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-gray-300 transition-all hover:bg-white/[0.06] hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <FiBox size={17} className="text-[#E59819]" />
                  Orders
                </span>
                <FiChevronRight size={15} className="text-gray-500 transition-transform group-hover:translate-x-0.5" />
              </Link>

              {/* My Services */}
              <Link
                to="/my-services"
                className="group mt-1 flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-gray-300 transition-all hover:bg-white/[0.06] hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <FiTool size={17} className="text-[#E59819]" />
                  My Services
                </span>
                <FiChevronRight size={15} className="text-gray-500 transition-transform group-hover:translate-x-0.5" />
              </Link>

              {/* Digital Products */}
              <Link
                to="/profile/digital-products"
                className="group mt-1 flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-gray-300 transition-all hover:bg-white/[0.06] hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <FiDownload size={17} className="text-[#E59819]" />
                  My Digital Products
                </span>
                <FiChevronRight size={15} className="text-gray-500 transition-transform group-hover:translate-x-0.5" />
              </Link>

              {/* Addresses */}
              <Link
                to="/profile/addresses"
                className="group mt-1 flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium text-gray-300 transition-all hover:bg-white/[0.06] hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <FiMapPin size={17} className="text-[#E59819]" />
                  Addresses
                </span>
                <FiChevronRight size={15} className="text-gray-500 transition-transform group-hover:translate-x-0.5" />
              </Link>

              {/* Logout */}
              <button
                onClick={logout}
                type="button"
                className="mt-3 flex w-full items-center gap-3 rounded-xl border-t border-white/[0.08] px-4 py-4 text-sm font-medium text-red-400 transition-all hover:bg-red-500/10 hover:text-red-300"
              >
                <FiLogOut size={17} />
                Logout
              </button>
            </nav>
          </aside>

          {/* =========================================================
              MAIN PROFILE CONTENT
          ========================================================= */}
          <div className="rounded-2xl border border-white/10 bg-[#13151A]/90 backdrop-blur-xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="border-b border-white/[0.08] px-6 py-6 sm:px-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E59819]">
                      Account
                    </span>
                    <span className="h-1 w-1 rounded-full bg-white/30" />
                    <span className="text-xs text-gray-400">
                      Personal Information
                    </span>
                  </div>

                  <h1 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                    My Profile
                  </h1>

                  <p className="mt-1.5 text-sm text-gray-400">
                    Manage your personal account details and preferences.
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              {loading ? (
                /* Loading Skeleton */
                <div className="grid gap-5 sm:grid-cols-2">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className={`rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 ${
                        item === 3 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div className="h-3 w-24 animate-pulse rounded bg-white/10" />
                      <div className="mt-3 h-5 w-3/5 animate-pulse rounded bg-white/10" />
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  {/* Account Information */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-white/20">
                      <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                        Full Name
                      </label>
                      <p className="mt-2 text-base font-semibold text-white">
                        {displayName}
                      </p>
                    </div>

                    {/* Email */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-white/20">
                      <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                        Email Address
                      </label>
                      <p className="mt-2 break-all text-base font-semibold text-white">
                        {user?.email || "-"}
                      </p>
                    </div>

                    {/* Phone */}
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 sm:col-span-2 transition-colors hover:border-white/20">
                      <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                        Phone Number
                      </label>
                      <p className="mt-2 text-base font-semibold text-white">
                        {user?.phone || "-"}
                      </p>
                    </div>
                  </div>

                  {/* Account Information Note */}
                  <div className="mt-7 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1E352B] text-white">
                      <FiSun size={17} className="text-[#E59819]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Your Smart Kitchen Account
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-gray-400">
                        Keep your account information up to date for a smoother shopping and express delivery experience.
                      </p>
                    </div>
                  </div>

                  {/* =====================================================
                      ACCOUNT OVERVIEW
                  ===================================================== */}
                  <div className="mt-8 border-t border-white/[0.08] pt-7">
                    <h3 className="font-serif text-lg font-bold text-white">
                      Account Quick Links
                    </h3>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      {/* My Orders */}
                      <Link
                        to="/profile/orders"
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all hover:-translate-y-0.5 hover:border-[#2E4F41] hover:bg-white/[0.08]"
                      >
                        <FiBox size={20} className="text-[#E59819]" />
                        <p className="mt-3 text-sm font-semibold text-white">
                          My Orders
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          View order history
                        </p>
                      </Link>

                      {/* My Services */}
                      <Link
                        to="/my-services"
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all hover:-translate-y-0.5 hover:border-[#2E4F41] hover:bg-white/[0.08]"
                      >
                        <FiTool size={20} className="text-[#E59819]" />
                        <p className="mt-3 text-sm font-semibold text-white">
                          My Services
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          Booked services
                        </p>
                      </Link>

                      {/* Digital Products */}
                      <Link
                        to="/profile/digital-products"
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all hover:-translate-y-0.5 hover:border-[#2E4F41] hover:bg-white/[0.08]"
                      >
                        <FiDownload size={20} className="text-[#E59819]" />
                        <p className="mt-3 text-sm font-semibold text-white">
                          Digital Products
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          Access downloads
                        </p>
                      </Link>

                      {/* Addresses */}
                      <Link
                        to="/profile/addresses"
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all hover:-translate-y-0.5 hover:border-[#2E4F41] hover:bg-white/[0.08]"
                      >
                        <FiMapPin size={20} className="text-[#E59819]" />
                        <p className="mt-3 text-sm font-semibold text-white">
                          Addresses
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          Saved addresses
                        </p>
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Profile;
