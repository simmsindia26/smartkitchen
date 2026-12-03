import {
  LayoutDashboard,
  Package,
  Shapes,
  Tag,
  CalendarDays,
  PartyPopper,
  Newspaper,
  ShoppingCart,
  Users,
  Star,
  MessageSquare,
  Settings,
  LogOut,
  X,
  Leaf,
  Sliders,
  Bell,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const menus = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    title: "Hero Banner",
    icon: Sliders,
    path: "/hero",
  },
  {
    title: "Products",
    icon: Package,
    path: "/products",
  },
  {
    title: "Categories",
    icon: Shapes,
    path: "/categories",
  },
  {
    title: "Brands",
    icon: Tag,
    path: "/brands",
  },
  {
    title: "Festivals",
    icon: PartyPopper,
    path: "/festivals",
  },
  {
    title: "Events",
    icon: CalendarDays,
    path: "/events",
  },
  {
  title: "Announcements",
  path: "/admin/announcements",
  icon: Bell,
},
  {
    title: "Blogs",
    icon: Newspaper,
    path: "/blogs",
  },
  {
    title: "Orders",
    icon: ShoppingCart,
    path: "/orders",
  },
  {
    title: "Customers",
    icon: Users,
    path: "/customers",
  },
  {
    title: "Reviews",
    icon: Star,
    path: "/reviews",
  },
  {
    title: "Enquiries",
    icon: MessageSquare,
    path: "/enquiries",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

const Sidebar = ({ open, onClose }: SidebarProps) => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-slate-100 bg-white/90 backdrop-blur-xl transition-all duration-300
        ${
          open
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-600 p-3">
              <Leaf className="text-white" size={22} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                Beyond Waste
              </h2>
              <p className="text-xs text-slate-400">
                Admin Panel
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 lg:hidden cursor-pointer"
          >
            <X />
          </button>
        </div>

        {/* Menu */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Navigation
          </p>

          <div className="space-y-2">
            {menus.map((menu) => {
              const Icon = menu.icon;

              return (
                <NavLink
                  key={menu.path}
                  to={menu.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-4 rounded-xl px-4 py-3 transition-all ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-lg"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <Icon size={20} />
                  <span className="font-medium">
                    {menu.title}
                  </span>
                </NavLink>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800 p-4">
          <button
            onClick={logout}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-red-500 hover:text-white cursor-pointer"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;