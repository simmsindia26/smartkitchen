import { useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";
import { toast } from "sonner";

import api from "../../../services/api";

interface Props {
  open: boolean;
  onClose: () => void;
  onUpdated: () => void;

  order: {
    _id: string;
    status: string;
  };
}

const statuses = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "PACKED",
  "SHIPPED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
  "RETURNED",
  "REFUNDED",
];

const UpdateStatusModal = ({
  open,
  onClose,
  onUpdated,
  order,
}: Props) => {
  const [status, setStatus] = useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    if (order) {
      setStatus(order.status);
    }
  }, [order]);

  if (!open) return null;

  const submit = async () => {
    try {
      setLoading(true);

      await api.patch(
        `/orders/${order._id}/status`,
        {
          status,
        }
      );

      toast.success(
        "Order status updated."
      );

      onUpdated();

      onClose();
    } catch {
      toast.error(
        "Unable to update order."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">

      <div className="w-full max-w-lg rounded-3xl bg-white shadow-xl">

        <div className="flex items-center justify-between border-b p-6">

          <h2 className="text-2xl font-bold">
            Update Order Status
          </h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={20} />
          </button>

        </div>

        <div className="space-y-6 p-6">

          <div>

            <label className="mb-2 block font-medium">
              Current Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
              className="h-12 w-full rounded-xl border px-4"
            >
              {statuses.map((item) => (

                <option
                  key={item}
                  value={item}
                >
                  {item.replaceAll(
                    "_",
                    " "
                  )}
                </option>

              ))}
            </select>

          </div>

          <div>

            <label className="mb-2 block font-medium">
              Admin Note
            </label>

            <textarea
              rows={5}
              placeholder="Reason / Remarks"
              className="w-full rounded-xl border p-4"
            />

          </div>

        </div>

        <div className="flex justify-end gap-3 border-t p-6">

          <button
            onClick={onClose}
            className="rounded-xl border px-6 py-3"
          >
            Cancel
          </button>

          <button
            onClick={submit}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-white"
          >
            {loading && (
              <Loader2
                size={18}
                className="animate-spin"
              />
            )}

            Update Status
          </button>

        </div>

      </div>

    </div>
  );
};

export default UpdateStatusModal;