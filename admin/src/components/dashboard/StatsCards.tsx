import CountUp from "react-countup";
import { motion } from "framer-motion";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  FileText,
  CalendarDays,
  Star,
  FolderTree,
} from "lucide-react";

interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  totalBlogs: number;
  totalEvents: number;
  totalCategories: number;
  totalReviews: number;
}

interface Props {
  stats: DashboardStats;
  loading: boolean;
}

const StatsCards = ({ stats, loading }: Props) => {
  const cards = [
    {
      title: "Revenue",
      value: stats.totalRevenue,
      prefix: "₹",
      icon: DollarSign,
      color: "from-emerald-500 to-green-600",
    },
    {
      title: "Orders",
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Customers",
      value: stats.totalCustomers,
      icon: Users,
      color: "from-purple-500 to-pink-600",
    },
    {
      title: "Products",
      value: stats.totalProducts,
      icon: Package,
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Categories",
      value: stats.totalCategories,
      icon: FolderTree,
      color: "from-cyan-500 to-sky-600",
    },
    {
      title: "Blogs",
      value: stats.totalBlogs,
      icon: FileText,
      color: "from-yellow-500 to-amber-600",
    },
    {
      title: "Events",
      value: stats.totalEvents,
      icon: CalendarDays,
      color: "from-violet-500 to-fuchsia-600",
    },
    {
      title: "Reviews",
      value: stats.totalReviews,
      icon: Star,
      color: "from-pink-500 to-rose-600",
    },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.05,
            }}
            whileHover={{
              y: -6,
            }}
            className="relative overflow-hidden rounded-3xl bg-white shadow-lg transition"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-5`}
            />

            <div className="relative p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-slate-900">
                    {loading ? (
                      "..."
                    ) : (
                     <>
  {card.prefix}
  {Number(card.value).toLocaleString()}
</>
                    )}
                  </h2>

                  <div className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    +12.6%
                  </div>
                </div>

                <div
                  className={`rounded-2xl bg-gradient-to-br ${card.color} p-4 text-white shadow-lg`}
                >
                  <Icon size={28} />
                </div>
              </div>

              <div className="mt-8 h-2 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${60 + index * 4}%`,
                  }}
                  transition={{
                    duration: 1.5,
                  }}
                  className={`h-full bg-gradient-to-r ${card.color}`}
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default StatsCards;