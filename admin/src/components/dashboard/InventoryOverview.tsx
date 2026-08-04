import {
  Package,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";

export interface ProductOverview {
  _id: string;
  name: string;
  sku: string;
  image?: string;
  stock: number;
  sold: number;
}

interface Props {
  topProducts: ProductOverview[];
  lowStock: ProductOverview[];
  loading: boolean;
}

const InventoryOverview = ({
  topProducts,
  lowStock,
  loading,
}: Props) => {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Top Selling Products */}

      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b p-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="text-emerald-600" />

            <div>
              <h2 className="text-xl font-bold">
                Top Selling Products
              </h2>

              <p className="text-sm text-slate-500">
                Best performers this month
              </p>
            </div>
          </div>
        </div>

        <div className="divide-y">
          {loading ? (
            <div className="p-6 text-center">
              Loading...
            </div>
          ) : (
            topProducts.map((product) => (
              <div
                key={product._id}
                className="flex items-center justify-between p-5 hover:bg-slate-50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full rounded-xl object-cover"
                      />
                    ) : (
                      <Package />
                    )}
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      {product.name}
                    </h4>

                    <p className="text-sm text-slate-500">
                      SKU : {product.sku}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold text-emerald-600">
                    {product.sold}
                  </p>

                  <p className="text-xs text-slate-500">
                    Sold
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Low Stock */}

      <div className="rounded-3xl border border-red-200 bg-white shadow-sm">
        <div className="border-b p-6">
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-red-500" />

            <div>
              <h2 className="text-xl font-bold">
                Low Stock Products
              </h2>

              <p className="text-sm text-slate-500">
                Products requiring attention
              </p>
            </div>
          </div>
        </div>

        <div className="divide-y">
          {loading ? (
            <div className="p-6 text-center">
              Loading...
            </div>
          ) : (
            lowStock.map((product) => (
              <div
                key={product._id}
                className="flex items-center justify-between p-5 hover:bg-red-50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-100">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full rounded-xl object-cover"
                      />
                    ) : (
                      <Package />
                    )}
                  </div>

                  <div>
                    <h4 className="font-semibold">
                      {product.name}
                    </h4>

                    <p className="text-sm text-slate-500">
                      SKU : {product.sku}
                    </p>
                  </div>
                </div>

                <div className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                  {product.stock} Left
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default InventoryOverview;