import {
  Package,
  ShoppingCart,
  FileText,
  CalendarDays,
  UserPlus,
} from "lucide-react";

export interface Activity {
  _id: string;
  title: string;
  description: string;
  createdAt: string;
}

interface Props {
  activities: Activity[];
  loading: boolean;
}

const iconMap: Record<string, any> = {
  product: Package,
  order: ShoppingCart,
  blog: FileText,
  event: CalendarDays,
  customer: UserPlus,
};

const colorMap: Record<string, string> = {
  product: "bg-blue-100 text-blue-600",
  order: "bg-green-100 text-green-600",
  blog: "bg-purple-100 text-purple-600",
  event: "bg-orange-100 text-orange-600",
  customer: "bg-pink-100 text-pink-600",
};

const getType = (title: string) => {
  const value = title.toLowerCase();

  if (value.includes("product")) return "product";
  if (value.includes("order")) return "order";
  if (value.includes("blog")) return "blog";
  if (value.includes("event")) return "event";
  if (value.includes("customer")) return "customer";

  return "product";
};

const formatTime = (date: string) => {
  return new Date(date).toLocaleString([], {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ActivityTimeline = ({
  activities,
  loading,
}: Props) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b p-6">
        <h2 className="text-xl font-bold">
          Recent Activity
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Latest updates across your platform
        </p>
      </div>

      <div className="max-h-[620px] overflow-y-auto p-6">
        {loading ? (
          <div className="py-20 text-center text-slate-400">
            Loading Activities...
          </div>
        ) : activities.length === 0 ? (
          <div className="py-20 text-center text-slate-400">
            No Activities Found
          </div>
        ) : (
          <div className="relative">
            <div className="absolute left-6 top-0 h-full w-px bg-slate-200" />

            <div className="space-y-8">
              {activities.map((activity) => {
                const type = getType(activity.title);

                const Icon = iconMap[type];

                return (
                  <div
                    key={activity._id}
                    className="relative flex gap-5"
                  >
                    <div
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full ${colorMap[type]}`}
                    >
                      <Icon size={20} />
                    </div>

                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900">
                        {activity.title}
                      </h4>

                      <p className="mt-1 text-sm text-slate-600">
                        {activity.description}
                      </p>

                      <span className="mt-2 block text-xs text-slate-400">
                        {formatTime(activity.createdAt)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityTimeline;