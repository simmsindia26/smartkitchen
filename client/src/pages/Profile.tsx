import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiBox,
  FiMapPin,
  FiUser,
  FiLogOut,
  FiEdit2,
  FiDownload,
  FiChevronRight,
  FiSun,
  FiTool,
} from "react-icons/fi";

import toast from "react-hot-toast";
import api from "../services/api";

interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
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

  return (
    <main className="min-h-screen bg-[#FFFDF5]">
      <section className="container mx-auto px-4 py-10 sm:py-14 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">

          {/* =========================================================
              SIDEBAR
          ========================================================= */}

          <aside className="space-y-5">

            {/* User Card */}
            <div className="rounded-2xl border border-[#E4E2D5] bg-white p-6 text-center">

              {/* Avatar */}
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#294536] text-2xl font-bold text-white shadow-sm">
                {user?.name?.charAt(0)?.toUpperCase() || "?"}
              </div>

              <h2 className="mt-4 font-display text-xl font-bold text-[#294536]">
                {user?.name || "User Account"}
              </h2>

              <p className="mt-1 truncate text-xs text-[#737A70]">
                {user?.email || "Welcome to your account"}
              </p>

              {/* Decorative Accent */}
              <div className="mt-5 flex items-center justify-center gap-2">
                <span className="h-px w-8 bg-[#E4E2D5]" />

                <FiSun
                  size={13}
                  className="text-[#C6A548]"
                />

                <span className="h-px w-8 bg-[#E4E2D5]" />
              </div>
            </div>

            {/* Navigation */}
            <nav className="rounded-2xl border border-[#E4E2D5] bg-white p-2">

              {/* Profile */}
              <div
                className="
                  flex w-full items-center gap-3
                  rounded-xl
                  bg-[#294536]
                  px-4 py-3.5
                  text-sm font-semibold
                  text-white
                "
              >
                <FiUser size={17} />
                <span>Profile</span>
              </div>

              {/* Orders */}
              <Link
                to="/profile/orders"
                className="
                  group
                  mt-1
                  flex w-full items-center justify-between
                  rounded-xl
                  px-4 py-3.5
                  text-sm font-medium
                  text-[#4E5A4F]
                  transition-all
                  hover:bg-[#F5F8EA]
                  hover:text-[#294536]
                "
              >
                <span className="flex items-center gap-3">
                  <FiBox
                    size={17}
                    className="text-[#6C7E32]"
                  />

                  Orders
                </span>

                <FiChevronRight
                  size={15}
                  className="text-[#A1A69A] transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              {/* My Services */}
              <Link
                to="/my-services"
                className="
                  group
                  mt-1
                  flex w-full items-center justify-between
                  rounded-xl
                  px-4 py-3.5
                  text-sm font-medium
                  text-[#4E5A4F]
                  transition-all
                  hover:bg-[#F5F8EA]
                  hover:text-[#294536]
                "
              >
                <span className="flex items-center gap-3">
                  <FiTool
                    size={17}
                    className="text-[#6C7E32]"
                  />

                  My Services
                </span>

                <FiChevronRight
                  size={15}
                  className="text-[#A1A69A] transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              {/* Digital Products */}
              <Link
                to="/profile/digital-products"
                className="
                  group
                  mt-1
                  flex w-full items-center justify-between
                  rounded-xl
                  px-4 py-3.5
                  text-sm font-medium
                  text-[#4E5A4F]
                  transition-all
                  hover:bg-[#F5F8EA]
                  hover:text-[#294536]
                "
              >
                <span className="flex items-center gap-3">
                  <FiDownload
                    size={17}
                    className="text-[#6C7E32]"
                  />

                  My Digital Products
                </span>

                <FiChevronRight
                  size={15}
                  className="text-[#A1A69A] transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              {/* Addresses */}
              <Link
                to="/profile/addresses"
                className="
                  group
                  mt-1
                  flex w-full items-center justify-between
                  rounded-xl
                  px-4 py-3.5
                  text-sm font-medium
                  text-[#4E5A4F]
                  transition-all
                  hover:bg-[#F5F8EA]
                  hover:text-[#294536]
                "
              >
                <span className="flex items-center gap-3">
                  <FiMapPin
                    size={17}
                    className="text-[#6C7E32]"
                  />

                  Addresses
                </span>

                <FiChevronRight
                  size={15}
                  className="text-[#A1A69A] transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              {/* Logout */}
              <button
                onClick={logout}
                type="button"
                className="
                  mt-3
                  flex w-full items-center gap-3
                  rounded-xl
                  border-t border-[#E8E7DC]
                  px-4 py-4
                  text-sm font-medium
                  text-[#9A5A45]
                  transition-all
                  hover:bg-[#FFF5EF]
                  hover:text-[#874532]
                "
              >
                <FiLogOut size={17} />
                Logout
              </button>
            </nav>
          </aside>

          {/* =========================================================
              MAIN PROFILE CONTENT
          ========================================================= */}

          <div className="rounded-2xl border border-[#E4E2D5] bg-white">

            {/* Header */}
            <div className="border-b border-[#E8E7DC] px-6 py-6 sm:px-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6C7E32]">
                      Account
                    </span>

                    <span className="h-1 w-1 rounded-full bg-[#C6A548]" />

                    <span className="text-xs text-[#858B7E]">
                      Personal Information
                    </span>
                  </div>

                  <h1 className="font-display text-2xl font-bold text-[#294536] sm:text-3xl">
                    My Profile
                  </h1>

                  <p className="mt-1.5 text-sm text-[#737A70]">
                    Manage your personal account information.
                  </p>
                </div>

                {/* Edit Button */}
                <button
                  type="button"
                  className="
                    inline-flex
                    items-center
                    justify-center
                    gap-2
                    self-start
                    rounded-lg
                    border border-[#D9DCCF]
                    bg-[#FAFBF6]
                    px-4 py-2.5
                    text-xs
                    font-semibold
                    text-[#294536]
                    transition-all
                    hover:border-[#A6B57A]
                    hover:bg-[#F5F8EA]
                  "
                >
                  <FiEdit2 size={14} />
                  Edit Profile
                </button>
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
                      className={`
                        rounded-xl
                        border border-[#E8E7DC]
                        bg-[#FAFBF6]
                        p-5
                        ${item === 3 ? "sm:col-span-2" : ""}
                      `}
                    >
                      <div className="h-3 w-24 animate-pulse rounded bg-[#E3E6D8]" />

                      <div className="mt-3 h-5 w-3/5 animate-pulse rounded bg-[#E8EAD9]" />
                    </div>
                  ))}

                </div>

              ) : (

                <>
                  {/* Account Information */}
                  <div className="grid gap-5 sm:grid-cols-2">

                    {/* Full Name */}
                    <div className="rounded-xl border border-[#E4E2D5] bg-[#FAFBF6] p-5 transition-colors hover:border-[#C8D0B2]">
                      <label className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#858B7E]">
                        Full Name
                      </label>

                      <p className="mt-2 text-base font-semibold text-[#294536]">
                        {user?.name || "-"}
                      </p>
                    </div>

                    {/* Email */}
                    <div className="rounded-xl border border-[#E4E2D5] bg-[#FAFBF6] p-5 transition-colors hover:border-[#C8D0B2]">
                      <label className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#858B7E]">
                        Email Address
                      </label>

                      <p className="mt-2 break-all text-base font-semibold text-[#294536]">
                        {user?.email || "-"}
                      </p>
                    </div>

                    {/* Phone */}
                    <div className="rounded-xl border border-[#E4E2D5] bg-[#FAFBF6] p-5 sm:col-span-2">
                      <label className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#858B7E]">
                        Phone Number
                      </label>

                      <p className="mt-2 text-base font-semibold text-[#294536]">
                        {user?.phone || "-"}
                      </p>
                    </div>

                  </div>

                  {/* Natural Account Note */}
                  <div className="mt-7 flex items-start gap-3 rounded-xl border border-[#E5E7D9] bg-[#F5F8EA] p-4">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#6C7E32]">
                      <FiSun size={17} />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#294536]">
                        Your WellDigit Account
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-[#737A70]">
                        Keep your account information up to date for a
                        smoother shopping and delivery experience.
                      </p>
                    </div>

                  </div>

                  {/* =====================================================
                      ACCOUNT OVERVIEW
                  ===================================================== */}

                  <div className="mt-8 border-t border-[#E8E7DC] pt-7">

                    <h3 className="font-display text-lg font-bold text-[#294536]">
                      Account Overview
                    </h3>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                      {/* My Orders */}
                      <Link
                        to="/profile/orders"
                        className="
                          rounded-xl
                          border border-[#E4E2D5]
                          bg-white
                          p-4
                          transition-all
                          hover:-translate-y-0.5
                          hover:border-[#A6B57A]
                          hover:bg-[#FAFBF6]
                        "
                      >
                        <FiBox
                          size={20}
                          className="text-[#6C7E32]"
                        />

                        <p className="mt-3 text-sm font-semibold text-[#294536]">
                          My Orders
                        </p>

                        <p className="mt-1 text-xs text-[#858B7E]">
                          View your orders
                        </p>
                      </Link>

                      {/* My Services */}
                      <Link
                        to="/my-services"
                        className="
                          rounded-xl
                          border border-[#E4E2D5]
                          bg-white
                          p-4
                          transition-all
                          hover:-translate-y-0.5
                          hover:border-[#A6B57A]
                          hover:bg-[#FAFBF6]
                        "
                      >
                        <FiTool
                          size={20}
                          className="text-[#6C7E32]"
                        />

                        <p className="mt-3 text-sm font-semibold text-[#294536]">
                          My Services
                        </p>

                        <p className="mt-1 text-xs text-[#858B7E]">
                          View your booked services
                        </p>
                      </Link>

                      {/* Digital Products */}
                      <Link
                        to="/profile/digital-products"
                        className="
                          rounded-xl
                          border border-[#E4E2D5]
                          bg-white
                          p-4
                          transition-all
                          hover:-translate-y-0.5
                          hover:border-[#A6B57A]
                          hover:bg-[#FAFBF6]
                        "
                      >
                        <FiDownload
                          size={20}
                          className="text-[#6C7E32]"
                        />

                        <p className="mt-3 text-sm font-semibold text-[#294536]">
                          Digital Products
                        </p>

                        <p className="mt-1 text-xs text-[#858B7E]">
                          Access your downloads
                        </p>
                      </Link>

                      {/* Addresses */}
                      <Link
                        to="/profile/addresses"
                        className="
                          rounded-xl
                          border border-[#E4E2D5]
                          bg-white
                          p-4
                          transition-all
                          hover:-translate-y-0.5
                          hover:border-[#A6B57A]
                          hover:bg-[#FAFBF6]
                        "
                      >
                        <FiMapPin
                          size={20}
                          className="text-[#6C7E32]"
                        />

                        <p className="mt-3 text-sm font-semibold text-[#294536]">
                          Addresses
                        </p>

                        <p className="mt-1 text-xs text-[#858B7E]">
                          Manage delivery addresses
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
