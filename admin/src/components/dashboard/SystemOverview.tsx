interface Props {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
}

const SystemOverview = ({
  totalRevenue,
  totalOrders,
  totalCustomers,
  totalProducts,
}: Props) => {
  const items = [
    {
      title: "Revenue",
      value: `₹${totalRevenue.toLocaleString()}`,
    },
    {
      title: "Orders",
      value: totalOrders,
    },
    {
      title: "Customers",
      value: totalCustomers,
    },
    {
      title: "Products",
      value: totalProducts,
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold">
        System Overview
      </h2>

      <div className="mt-6 space-y-6">
        {items.map((item) => (
          <div key={item.title}>
            <div className="mb-2 flex justify-between">
              <span className="text-slate-500">
                {item.title}
              </span>

              <span className="font-semibold">
                {item.value}
              </span>
            </div>

            <div className="h-2 rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{
                  width: `${Math.floor(
                    Math.random() * 35 + 60
                  )}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemOverview;