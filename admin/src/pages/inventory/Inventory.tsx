import { useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  AlertTriangle,
  Package,
  Archive,
  TrendingDown,
} from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

import api from "../../services/api";

interface Product {
  _id: string;

  name: string;

  sku: string;

  images: string[];

  category?: {
    name: string;
  };

  stock: number;

  reservedStock: number;

  lowStockThreshold: number;

  status: string;
}

const Inventory = () => {
  const [products, setProducts] =
    useState<Product[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        "/products"
      );

      setProducts(res.data.data || []);
    } catch {
      toast.error(
        "Unable to load inventory."
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts =
    useMemo(() => {
      return products.filter((product) => {
        const keyword =
          search.toLowerCase();

        return (
          product.name
            ?.toLowerCase()
            .includes(keyword) ||
          product.sku
            ?.toLowerCase()
            .includes(keyword)
        );
      });
    }, [products, search]);

  const totalProducts =
    products.length;

  const outOfStock =
    products.filter(
      (item) => item.stock <= 0
    ).length;

  const lowStock =
    products.filter(
      (item) =>
        item.stock > 0 &&
        item.stock <=
          item.lowStockThreshold
    ).length;

  const totalStock = products.reduce(
    (acc, item) => acc + item.stock,
    0
  );

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Inventory
          </h1>

          <p className="mt-2 text-slate-500">
            Monitor and manage product stock.
          </p>

        </div>

        <button
          onClick={loadInventory}
          className="flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-100"
        >
          <RefreshCw size={18} />

          Refresh

        </button>

      </div>

      <div className="grid gap-6 lg:grid-cols-4">

        <div className="rounded-3xl bg-white p-6 shadow-sm">

          <div className="flex items-center gap-4">

            <Package className="text-blue-600" />

            <div>

              <p className="text-sm text-slate-500">
                Products
              </p>

              <h2 className="text-3xl font-bold">
                {totalProducts}
              </h2>

            </div>

          </div>

        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">

          <div className="flex items-center gap-4">

            <Archive className="text-emerald-600" />

            <div>

              <p className="text-sm text-slate-500">
                Total Stock
              </p>

              <h2 className="text-3xl font-bold">
                {totalStock}
              </h2>

            </div>

          </div>

        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">

          <div className="flex items-center gap-4">

            <TrendingDown className="text-yellow-600" />

            <div>

              <p className="text-sm text-slate-500">
                Low Stock
              </p>

              <h2 className="text-3xl font-bold">
                {lowStock}
              </h2>

            </div>

          </div>

        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">

          <div className="flex items-center gap-4">

            <AlertTriangle className="text-red-600" />

            <div>

              <p className="text-sm text-slate-500">
                Out Of Stock
              </p>

              <h2 className="text-3xl font-bold">
                {outOfStock}
              </h2>

            </div>

          </div>

        </div>

      </div>

      <div className="relative">

        <Search
          size={18}
          className="absolute left-4 top-3.5 text-slate-400"
        />

        <input
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search Product / SKU..."
          className="h-12 w-full rounded-xl border pl-11 pr-4"
        />

      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Product
              </th>

              <th className="p-4 text-left">
                SKU
              </th>

              <th className="p-4 text-center">
                Category
              </th>

              <th className="p-4 text-center">
                Stock
              </th>

              <th className="p-4 text-center">
                Reserved
              </th>

              <th className="p-4 text-center">
                Available
              </th>

              <th className="p-4 text-center">
                Status
              </th>

              <th className="p-4 text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>
                        {filteredProducts.map((product) => {
              const available =
                product.stock -
                product.reservedStock;

              const isOutOfStock =
                product.stock <= 0;

              const isLowStock =
                product.stock > 0 &&
                product.stock <=
                  product.lowStockThreshold;

              return (
                <tr
                  key={product._id}
                  className="border-t hover:bg-slate-50"
                >

                  <td className="p-4">

                    <div className="flex items-center gap-4">

                      <img
                        src={
                          product.images?.[0] ||
                          "/placeholder.png"
                        }
                        alt={product.name}
                        className="h-16 w-16 rounded-xl border object-cover"
                      />

                      <div>

                        <h4 className="font-semibold">
                          {product.name}
                        </h4>

                        <p className="mt-1 text-sm text-slate-500">
                          {product.status}
                        </p>

                      </div>

                    </div>

                  </td>

                  <td className="p-4 font-medium">

                    {product.sku}

                  </td>

                  <td className="p-4 text-center">

                    {product.category?.name || "-"}

                  </td>

                  <td className="p-4 text-center font-semibold">

                    {product.stock}

                  </td>

                  <td className="p-4 text-center">

                    {product.reservedStock}

                  </td>

                  <td className="p-4 text-center">

                    <span
                      className={`font-semibold ${
                        available <= 0
                          ? "text-red-600"
                          : "text-emerald-600"
                      }`}
                    >
                      {available}
                    </span>

                  </td>

                  <td className="p-4 text-center">

                    {isOutOfStock ? (

                      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                        Out of Stock
                      </span>

                    ) : isLowStock ? (

                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                        Low Stock
                      </span>

                    ) : (

                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                        In Stock
                      </span>

                    )}

                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-2">

                      <Link
                        to={`/inventory/${product._id}`}
                        className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100"
                      >
                        Manage
                      </Link>

                      <Link
                        to={`/inventory/history/${product._id}`}
                        className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium hover:bg-slate-200"
                      >
                        History
                      </Link>

                    </div>

                  </td>

                </tr>
              );
            })}

            {!loading &&
              filteredProducts.length === 0 && (

              <tr>

                <td
                  colSpan={8}
                  className="p-10 text-center text-slate-500"
                >
                  No Products Found
                </td>

              </tr>

            )}

            {loading && (

              <tr>

                <td
                  colSpan={8}
                  className="p-10 text-center"
                >
                  Loading Inventory...
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Inventory;