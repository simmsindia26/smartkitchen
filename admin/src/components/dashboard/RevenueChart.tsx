import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface RevenueItem {
  month: string;
  revenue: number;
}

interface Props {
  data: RevenueItem[];
  loading: boolean;
}

const RevenueChart = ({ data, loading }: Props) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Revenue Analytics
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Monthly revenue overview
          </p>
        </div>

        <div className="rounded-xl bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
          This Year
        </div>
      </div>

      <div className="h-[380px]">
        {loading ? (
          <div className="flex h-full items-center justify-center text-slate-400">
            Loading Chart...
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{
                top: 20,
                right: 20,
                left: -10,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient
                  id="revenueGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#10b981"
                    stopOpacity={0.5}
                  />

                  <stop
                    offset="95%"
                    stopColor="#10b981"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="4 4"
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="month"
                tick={{ fill: "#64748b" }}
              />

              <YAxis
                tick={{ fill: "#64748b" }}
              />

<Tooltip
  formatter={(value) => {
    const amount = Number(value ?? 0);

    return [`₹${amount.toLocaleString()}`, "Revenue"];
  }}
/>
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#10b981"
                strokeWidth={3}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default RevenueChart;