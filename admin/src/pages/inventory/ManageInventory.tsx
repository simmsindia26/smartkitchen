import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Minus,
  Package,
  History,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface StockHistory {
  _id: string;

  type: "IN" | "OUT" | "ADJUSTMENT";

  quantity: number;

  previousStock: number;

  currentStock: number;

  reason: string;

  notes?: string;

  createdBy?: {
    name: string;
  };

  createdAt: string;
}

interface Product {
  _id: string;

  name: string;

  sku: string;

  images: string[];

  stock: number;

  reservedStock: number;

  lowStockThreshold: number;

  stockHistory: StockHistory[];
}

const ManageInventory = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [product, setProduct] =
    useState<Product | null>(null);

  const [type, setType] =
    useState("IN");

  const [quantity, setQuantity] =
    useState(1);

  const [reason, setReason] =
    useState("");

  const [notes, setNotes] =
    useState("");

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        `/products/${id}`
      );

      setProduct(res.data.data);
    } catch {
      toast.error(
        "Unable to load inventory."
      );

      navigate("/inventory");
    } finally {
      setLoading(false);
    }
  };

  const updateStock = async () => {
    if (!quantity) {
      return toast.error(
        "Enter stock quantity."
      );
    }

    try {
      setSaving(true);

      await api.patch(
        `/products/${id}/stock`,
        {
          type,
          quantity,
          reason,
          notes,
        }
      );

      toast.success(
        "Inventory updated successfully."
      );

      setQuantity(1);
      setReason("");
      setNotes("");

      loadProduct();
    } catch {
      toast.error(
        "Unable to update inventory."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        Loading...

      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="space-y-8">

      <div className="flex items-center gap-4">

        <button
          onClick={() =>
            navigate("/inventory")
          }
          className="rounded-xl border p-3 hover:bg-slate-100"
        >
          <ArrowLeft size={20} />
        </button>

        <div>

          <h1 className="text-4xl font-bold">
            Manage Inventory
          </h1>

          <p className="mt-2 text-slate-500">
            Update stock for {product.name}
          </p>

        </div>

      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        <div className="space-y-8 lg:col-span-2">

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="flex items-center gap-5">

              <img
                src={
                  product.images?.[0]
                }
                className="h-28 w-28 rounded-2xl border object-cover"
              />

              <div>

                <h2 className="text-2xl font-bold">
                  {product.name}
                </h2>

                <p className="mt-2 text-slate-500">
                  SKU : {product.sku}
                </p>

              </div>

            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">

              <div className="rounded-2xl border p-5 text-center">

                <Package className="mx-auto mb-3 text-blue-600" />

                <p className="text-sm text-slate-500">
                  Current Stock
                </p>

                <h2 className="mt-2 text-4xl font-bold">
                  {product.stock}
                </h2>

              </div>

              <div className="rounded-2xl border p-5 text-center">

                <Package className="mx-auto mb-3 text-yellow-600" />

                <p className="text-sm text-slate-500">
                  Reserved
                </p>

                <h2 className="mt-2 text-4xl font-bold">
                  {product.reservedStock}
                </h2>

              </div>

              <div className="rounded-2xl border p-5 text-center">

                <Package className="mx-auto mb-3 text-emerald-600" />

                <p className="text-sm text-slate-500">
                  Available
                </p>

                <h2 className="mt-2 text-4xl font-bold">
                  {product.stock -
                    product.reservedStock}
                </h2>

              </div>

            </div>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-2xl font-semibold">
              Stock Adjustment
            </h2>
                        <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block font-medium">
                  Adjustment Type
                </label>

                <select
                  value={type}
                  onChange={(e) =>
                    setType(e.target.value)
                  }
                  className="h-12 w-full rounded-xl border px-4"
                >
                  <option value="IN">
                    Increase Stock
                  </option>

                  <option value="OUT">
                    Decrease Stock
                  </option>

                  <option value="ADJUSTMENT">
                    Manual Adjustment
                  </option>

                </select>

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Quantity
                </label>

                <div className="flex overflow-hidden rounded-xl border">

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) =>
                        Math.max(1, prev - 1)
                      )
                    }
                    className="flex h-12 w-12 items-center justify-center border-r hover:bg-slate-100"
                  >
                    <Minus size={18} />
                  </button>

                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(
                        Number(e.target.value)
                      )
                    }
                    className="h-12 flex-1 text-center outline-none"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => prev + 1)
                    }
                    className="flex h-12 w-12 items-center justify-center border-l hover:bg-slate-100"
                  >
                    <Plus size={18} />
                  </button>

                </div>

              </div>

              <div className="md:col-span-2">

                <label className="mb-2 block font-medium">
                  Reason
                </label>

                <input
                  value={reason}
                  onChange={(e) =>
                    setReason(e.target.value)
                  }
                  placeholder="Purchase, Damage, Manual Correction..."
                  className="h-12 w-full rounded-xl border px-4"
                />

              </div>

              <div className="md:col-span-2">

                <label className="mb-2 block font-medium">
                  Notes
                </label>

                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) =>
                    setNotes(e.target.value)
                  }
                  placeholder="Additional notes..."
                  className="w-full rounded-xl border p-4"
                />

              </div>

            </div>

            <div className="mt-8 flex justify-end">

              <button
                onClick={updateStock}
                disabled={saving}
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-white disabled:opacity-60"
              >
                {saving && (
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
                )}

                Save Inventory

              </button>

            </div>

          </div>

        </div>

        {/* Stock History */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <div className="mb-6 flex items-center gap-2">

            <History size={22} />

            <h2 className="text-xl font-semibold">
              Recent Stock History
            </h2>

          </div>

          <div className="space-y-5">

            {product.stockHistory?.length ? (

              product.stockHistory.map((history) => (

                <div
                  key={history._id}
                  className="rounded-2xl border p-5"
                >

                  <div className="flex items-center justify-between">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        history.type === "IN"
                          ? "bg-emerald-100 text-emerald-700"
                          : history.type === "OUT"
                          ? "bg-red-100 text-red-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {history.type}
                    </span>

                    <span className="text-sm text-slate-500">
                      {new Date(
                        history.createdAt
                      ).toLocaleString()}
                    </span>

                  </div>

                  <div className="mt-4 space-y-2 text-sm">

                    <p>
                      <strong>Qty:</strong>{" "}
                      {history.quantity}
                    </p>

                    <p>
                      <strong>Previous:</strong>{" "}
                      {history.previousStock}
                    </p>

                    <p>
                      <strong>Current:</strong>{" "}
                      {history.currentStock}
                    </p>

                    <p>
                      <strong>Reason:</strong>{" "}
                      {history.reason}
                    </p>

                    {history.notes && (
                      <p>
                        <strong>Notes:</strong>{" "}
                        {history.notes}
                      </p>
                    )}

                    {history.createdBy && (
                      <p>
                        <strong>Updated By:</strong>{" "}
                        {history.createdBy.name}
                      </p>
                    )}

                  </div>

                </div>

              ))

            ) : (

              <div className="rounded-xl border border-dashed p-10 text-center text-slate-500">

                No stock movement history found.

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default ManageInventory;