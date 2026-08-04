import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiBox,
  FiMapPin,
  FiUser,
  FiLogOut,
  FiEdit2,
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
  const navigate = useNavigate();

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
    <section className="container mx-auto px-4 py-12 sm:py-16 text-[hsl(var(--ink))]">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">

        {/* Navigation Sidebar */}
        <aside className="space-y-6">
          <div className="p-6 bg-[hsl(var(--paper))] paper-border shadow-paper text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center bg-[hsl(var(--primary))] text-2xl font-mono font-bold text-[hsl(var(--paper))] paper-border shadow-paper-sm">
              {user?.name?.charAt(0) || "?"}
            </div>

            <h2 className="mt-4 font-display font-semibold text-xl text-[hsl(var(--ink))]">
              {user?.name || "User Account"}
            </h2>

            <p className="mt-1 font-mono text-xs text-[hsl(var(--ink))/0.6]">
              {user?.email}
            </p>
          </div>

          <nav className="space-y-2 font-mono text-xs font-bold uppercase tracking-wider">
            {/* Active Profile Tab */}
            <div className="flex w-full items-center gap-3 px-4 py-3 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] paper-border shadow-paper">
              <FiUser className="w-4 h-4" />
              Profile
            </div>

            {/* Directs to Orders Page */}
            <Link
              to="/profile/orders"
              className="flex w-full items-center gap-3 px-4 py-3 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] hover:bg-[hsl(var(--clay))] paper-border transition-all"
            >
              <FiBox className="w-4 h-4" />
              Orders
            </Link>

            {/* Directs to Addresses Page */}
            <Link
              to="/profile/addresses"
              className="flex w-full items-center gap-3 px-4 py-3 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] hover:bg-[hsl(var(--clay))] paper-border transition-all"
            >
              <FiMapPin className="w-4 h-4" />
              Addresses
            </Link>

            {/* Logout Button */}
            <button
              onClick={logout}
              className="mt-6 flex w-full items-center gap-3 px-4 py-3 bg-[hsl(var(--paper))] text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--paper))] paper-border transition-all"
            >
              <FiLogOut className="w-4 h-4" />
              Logout
            </button>
          </nav>
        </aside>

        {/* Main Content Area - Dedicated Profile Card */}
        <div className="p-6 sm:p-8 bg-[hsl(var(--paper))] border-b border-[hsl(var(--ink))/0.15]">
          <div className="mb-8 flex items-center justify-between border-b border-[hsl(var(--ink))/0.15] pb-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[hsl(var(--ink))]">
                My Profile
              </h2>
              <p className="mt-1 font-mono text-xs text-[hsl(var(--ink))/0.6] uppercase tracking-wider">
                Personal Account Information
              </p>
            </div>

            <button className="flex items-center gap-2 bg-[hsl(var(--paper))] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider paper-border shadow-paper-sm hover:bg-[hsl(var(--clay))] transition-all">
              <FiEdit2 className="w-3.5 h-3.5" />
              Edit
            </button>
          </div>

          {loading ? (
            <div className="py-8 font-mono text-xs text-[hsl(var(--ink))/0.5] uppercase tracking-wider">
              Loading user profile...
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 font-mono">
              <div className="p-4 border border-[hsl(var(--ink))/0.15]">
                <label className="text-[11px] font-bold uppercase text-[hsl(var(--ink))/0.6] tracking-wider">
                  Full Name
                </label>
                <p className="mt-1.5 text-base font-semibold text-[hsl(var(--ink))]">
                  {user?.name || "-"}
                </p>
              </div>

              <div className="p-4 border border-[hsl(var(--ink))/0.15]">
                <label className="text-[11px] font-bold uppercase text-[hsl(var(--ink))/0.6] tracking-wider">
                  Email Address
                </label>
                <p className="mt-1.5 text-base font-semibold text-[hsl(var(--ink))]">
                  {user?.email || "-"}
                </p>
              </div>

              <div className="p-4 border border-[hsl(var(--ink))/0.15] sm:col-span-2">
                <label className="text-[11px] font-bold uppercase text-[hsl(var(--ink))/0.6] tracking-wider">
                  Phone Number
                </label>
                <p className="mt-1.5 text-base font-semibold text-[hsl(var(--ink))]">
                  {user?.phone || "-"}
                </p>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default Profile;