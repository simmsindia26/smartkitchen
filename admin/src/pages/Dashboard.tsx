import { Link } from "react-router-dom";
import { 
  Shapes, 
  PartyPopper, 
  CalendarDays, 
  Newspaper, 
  ShoppingCart, 
  Sliders, 
  Plus,
  ArrowRight
} from "lucide-react";


import QuickActions from "../components/dashboard/QuickActions";

const Dashboard = () => {
  const managementShortcuts = [
    { title: "Add Product", path: "/products", icon: Plus, color: "bg-blue-500" },
    { title: "Manage Hero Slides", path: "/hero", icon: Sliders, color: "bg-emerald-500" },
    { title: "View Orders", path: "/orders", icon: ShoppingCart, color: "bg-violet-500" },
    { title: "Manage Festivals", path: "/festivals", icon: PartyPopper, color: "bg-amber-500" },
    { title: "Manage Categories", path: "/categories", icon: Shapes, color: "bg-pink-500" },
    { title: "Manage Events", path: "/events", icon: CalendarDays, color: "bg-cyan-500" },
    { title: "Manage Blogs", path: "/blogs", icon: Newspaper, color: "bg-indigo-500" },
        { title: "Manage User", path: "/customers", icon: Shapes, color: "bg-pink-500" },
        { title: "Manage Services", path: "/admin/service-bookings", icon: Shapes, color: "bg-pink-500" },

  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">
            Dashboard
          </h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400 text-sm md:text-base">
            Welcome back! Here's what's happening today across your platform.
          </p>
        </div>
      </div>

      {/* Quick Access Grid to Routes */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {managementShortcuts.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="group flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl text-white ${item.color}`}>
                  <Icon size={20} />
                </div>
                <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">
                  {item.title}
                </span>
              </div>
              <ArrowRight size={16} className="text-slate-400 transition-transform group-hover:translate-x-1" />
            </Link>
          );
        })}
      </div>

      {/* Quick Actions + Overview */}
      <div className="grid gap-6 xl:grid-cols-2">
        <QuickActions />
      </div>
    </div>
  );
};

export default Dashboard;