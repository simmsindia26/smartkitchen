import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  RefreshCw,
  Eye,
  RotateCcw,
  IndianRupee,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface ReturnRequest {
  _id: string;

  returnNumber: string;

  orderNumber: string;

  customer: {
    _id: string;
    name: string;
    phone: string;
  };

  refundAmount: number;

  refundStatus:
    | "PENDING"
    | "PROCESSING"
    | "COMPLETED"
    | "REJECTED";

  status:
    | "REQUESTED"
    | "APPROVED"
    | "PICKUP_SCHEDULED"
    | "RECEIVED"
    | "INSPECTED"
    | "REFUND_INITIATED"
    | "REFUNDED"
    | "REJECTED";

  createdAt: string;
}

const Returns = () => {
  const [returns, setReturns] =
    useState<ReturnRequest[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("");

  useEffect(() => {
    loadReturns();
  }, []);

  const loadReturns = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        "/returns"
      );

      setReturns(res.data.data || []);
    } catch {
      toast.error(
        "Unable to load returns."
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredReturns =
    useMemo(() => {
      return returns.filter((item) => {
        const keyword =
          search.toLowerCase();

        const matchesSearch =
          item.returnNumber
            .toLowerCase()
            .includes(keyword) ||
          item.orderNumber
            .toLowerCase()
            .includes(keyword) ||
          item.customer.name
            .toLowerCase()
            .includes(keyword) ||
          item.customer.phone
            .toLowerCase()
            .includes(keyword);

        const matchesStatus =
          !statusFilter ||
          item.status === statusFilter;

        return (
          matchesSearch &&
          matchesStatus
        );
      });
    }, [
      returns,
      search,
      statusFilter,
    ]);

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Returns & Refunds
          </h1>

          <p className="mt-2 text-slate-500">
            Manage product return requests.
          </p>

        </div>

        <button
          onClick={loadReturns}
          className="flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-100"
        >
          <RefreshCw size={18} />

          Refresh

        </button>

      </div>

      <div className="grid gap-6 lg:grid-cols-4">

        <div className="relative lg:col-span-3">

          <Search
            size={18}
            className="absolute left-4 top-3.5 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search Return / Order / Customer..."
            className="h-12 w-full rounded-xl border pl-11 pr-4"
          />

        </div>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value
            )
          }
          className="h-12 rounded-xl border px-4"
        >
          <option value="">
            All Status
          </option>

          <option value="REQUESTED">
            Requested
          </option>

          <option value="APPROVED">
            Approved
          </option>

          <option value="PICKUP_SCHEDULED">
            Pickup Scheduled
          </option>

          <option value="RECEIVED">
            Received
          </option>

          <option value="INSPECTED">
            Inspected
          </option>

          <option value="REFUND_INITIATED">
            Refund Initiated
          </option>

          <option value="REFUNDED">
            Refunded
          </option>

          <option value="REJECTED">
            Rejected
          </option>

        </select>

      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Return
              </th>

              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-center">
                Refund
              </th>

              <th className="p-4 text-center">
                Return Status
              </th>

              <th className="p-4 text-center">
                Refund Status
              </th>

              <th className="p-4 text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>
                        {filteredReturns.map((item) => (

              <tr
                key={item._id}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-4">

                  <div>

                    <h4 className="font-semibold">
                      #{item.returnNumber}
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      Order #{item.orderNumber}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {new Date(
                        item.createdAt
                      ).toLocaleString()}
                    </p>

                  </div>

                </td>

                <td className="p-4">

                  <div>

                    <h4 className="font-semibold">
                      {item.customer.name}
                    </h4>

                    <p className="text-sm text-slate-500">
                      {item.customer.phone}
                    </p>

                  </div>

                </td>

                <td className="p-4 text-center">

                  <div className="flex items-center justify-center gap-1 font-semibold">

                    <IndianRupee size={16} />

                    {item.refundAmount.toLocaleString(
                      "en-IN"
                    )}

                  </div>

                </td>

                <td className="p-4 text-center">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.status ===
                      "REFUNDED"
                        ? "bg-emerald-100 text-emerald-700"
                        : item.status ===
                            "REJECTED"
                        ? "bg-red-100 text-red-700"
                        : item.status ===
                            "REQUESTED"
                        ? "bg-yellow-100 text-yellow-700"
                        : item.status ===
                            "APPROVED"
                        ? "bg-blue-100 text-blue-700"
                        : item.status ===
                            "PICKUP_SCHEDULED"
                        ? "bg-indigo-100 text-indigo-700"
                        : item.status ===
                            "RECEIVED"
                        ? "bg-purple-100 text-purple-700"
                        : item.status ===
                            "INSPECTED"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-cyan-100 text-cyan-700"
                    }`}
                  >
                    {item.status.replaceAll(
                      "_",
                      " "
                    )}
                  </span>

                </td>

                <td className="p-4 text-center">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.refundStatus ===
                      "COMPLETED"
                        ? "bg-emerald-100 text-emerald-700"
                        : item.refundStatus ===
                            "REJECTED"
                        ? "bg-red-100 text-red-700"
                        : item.refundStatus ===
                            "PROCESSING"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.refundStatus}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-2">

                    <Link
                      to={`/returns/${item._id}`}
                      className="rounded-lg bg-slate-100 p-2 hover:bg-slate-200"
                    >
                      <Eye size={18} />
                    </Link>

                    <Link
                      to={`/returns/${item._id}`}
                      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                    >
                      <RotateCcw size={18} />
                    </Link>

                  </div>

                </td>

              </tr>

            ))}

            {!loading &&
              filteredReturns.length === 0 && (

              <tr>

                <td
                  colSpan={6}
                  className="p-10 text-center text-slate-500"
                >
                  No Return Requests Found
                </td>

              </tr>

            )}

            {loading && (

              <tr>

                <td
                  colSpan={6}
                  className="p-10 text-center"
                >
                  Loading Return Requests...
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Returns;