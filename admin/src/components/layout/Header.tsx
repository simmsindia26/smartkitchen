import { Bell, Menu, Search, UserCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface HeaderProps {
  onMenu: () => void;
}

const Header = ({ onMenu }: HeaderProps) => {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 h-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex h-full items-center justify-between px-6 lg:px-8">

        {/* Left */}

        <div className="flex items-center gap-4">

          <button
            onClick={onMenu}
            className="rounded-xl border border-slate-200 p-2 lg:hidden"
          >
            <Menu size={22} />
          </button>

          <div className="hidden items-center rounded-xl border border-slate-200 bg-slate-50 px-4 lg:flex">

            <Search
              size={18}
              className="text-slate-400"
            />

            <input
              type="text"
              placeholder="Search..."
              className="h-11 w-72 bg-transparent px-3 outline-none"
            />

          </div>

        </div>

        {/* Right */}

        <div className="flex items-center gap-4">

          <button className="relative rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100">

            <Bell size={20} />

            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500" />

          </button>

          <div className="relative">

            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 transition hover:bg-slate-100"
            >

              <UserCircle2
                size={40}
                className="text-emerald-600"
              />

              <div className="hidden text-left md:block">

                <h4 className="text-sm font-semibold">
                  Administrator
                </h4>

                <p className="text-xs text-slate-500">
                  Super Admin
                </p>

              </div>

              <ChevronDown size={18} />

            </button>

            {open && (
              <div className="absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

                <div className="border-b border-slate-100 p-4">

                  <h4 className="font-semibold">
                    Administrator
                  </h4>

                  <p className="text-sm text-slate-500">
                    admin@beyondwaste.in
                  </p>

                </div>

                <button className="w-full px-5 py-3 text-left transition hover:bg-slate-100">
                  Profile
                </button>

                <button className="w-full px-5 py-3 text-left transition hover:bg-slate-100">
                  Settings
                </button>

                <button
                  onClick={logout}
                  className="w-full px-5 py-3 text-left text-red-500 transition hover:bg-red-50"
                >
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </div>
    </header>
  );
};

export default Header;