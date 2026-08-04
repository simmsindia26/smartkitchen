import {
  Package,
  FolderTree,
  FileText,
  CalendarDays,
  TicketPercent,
  Image,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const actions = [
  {
    title: "Add Product",
    icon: Package,
    color: "bg-blue-500",
    path: "/products/add",
  },
  {
    title: "Category",
    icon: FolderTree,
    color: "bg-purple-500",
    path: "/categories/add",
  },
  {
    title: "New Blog",
    icon: FileText,
    color: "bg-green-500",
    path: "/blogs/add",
  },
  {
    title: "New Event",
    icon: CalendarDays,
    color: "bg-orange-500",
    path: "/events/create",
  },
  {
    title: "Coupon",
    icon: TicketPercent,
    color: "bg-pink-500",
    path: "/coupons/create",
  },
  {
    title: "Banner",
    icon: Image,
    color: "bg-cyan-500",
    path: "/banners/create",
  },
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">
        Quick Actions
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        Frequently used shortcuts
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {actions.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              onClick={() => navigate(item.path)}
              className="group rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg"
            >
              <div
                className={`inline-flex rounded-2xl ${item.color} p-4 text-white`}
              >
                <Icon size={24} />
              </div>

              <h3 className="mt-4 font-semibold">
                {item.title}
              </h3>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;