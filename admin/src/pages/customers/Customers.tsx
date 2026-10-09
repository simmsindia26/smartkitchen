import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  Search,
  RefreshCw,
  Mail,
  Phone,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Customer {
  _id: string;

  firstName: string;

  lastName: string;

  email: string;

  phone: string;

  avatar?: string;

  isActive?: boolean;

  role?: string;

  totalOrders: number;

  totalSpent: number;

  createdAt: string;
}

const Customers = () => {
  const [customers, setCustomers] =
    useState<Customer[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  /* ============================================================
     LOAD CUSTOMERS
  ============================================================ */

  const loadCustomers = async () => {
    try {
      setLoading(true);

      const res =
        await api.get(
          "/auth/customers"
        );

      console.log(
        "CUSTOMERS RESPONSE:",
        res.data
      );

      const data =
        res.data?.data;

      if (Array.isArray(data)) {
        setCustomers(data);
      } else if (
        Array.isArray(data?.customers)
      ) {
        setCustomers(
          data.customers
        );
      } else {
        setCustomers([]);
      }

    } catch (error: any) {
      console.error(
        "Load customers error:",
        error
      );

      setCustomers([]);

      toast.error(
        error.response?.data?.message ||
          "Unable to load customers."
      );

    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     INITIAL LOAD
  ============================================================ */

  useEffect(() => {
    loadCustomers();
  }, []);

  /* ============================================================
     FILTER
  ============================================================ */

  const filteredCustomers =
    Array.isArray(customers)
      ? customers.filter(
          (customer) => {
            const keyword =
              search
                .toLowerCase()
                .trim();

            if (!keyword) {
              return true;
            }

            const fullName =
              `${customer.firstName || ""} ${
                customer.lastName || ""
              }`.toLowerCase();

            return (
              fullName.includes(
                keyword
              ) ||
              customer.email
                ?.toLowerCase()
                .includes(keyword) ||
              customer.phone
                ?.toLowerCase()
                .includes(keyword)
            );
          }
        )
      : [];

  /* ============================================================
     PAGE
  ============================================================ */

  return (
    <div className="space-y-8">

      {/* ========================================================
          HEADER
      ======================================================== */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-4xl font-bold text-slate-900">
            Customers
          </h1>

          <p className="mt-2 text-slate-500">
            Manage all registered customers.
          </p>

        </div>

        <button
          type="button"
          onClick={loadCustomers}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >

          <RefreshCw
            size={18}
            className={
              loading
                ? "animate-spin"
                : ""
            }
          />

          Refresh

        </button>

      </div>

      {/* ========================================================
          SEARCH
      ======================================================== */}

      <div className="relative">

        <Search
          size={18}
          className="absolute left-4 top-3.5 text-slate-400"
        />

        <input
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          placeholder="Search customer by name, email or phone..."
          className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        />

      </div>

      {/* ========================================================
          TABLE
      ======================================================== */}

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            <thead className="bg-slate-100">

              <tr>

                <th className="p-4 text-left">
                  Customer
                </th>

                <th className="p-4 text-left">
                  Contact
                </th>

                <th className="p-4 text-center">
                  Orders
                </th>

                <th className="p-4 text-right">
                  Total Spent
                </th>

                <th className="p-4 text-center">
                  Status
                </th>

                <th className="p-4 text-center">
                  Joined
                </th>

                <th className="p-4 text-center">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {/* ==================================================
                  LOADING
              ================================================== */}

              {loading && (

                <tr>

                  <td
                    colSpan={7}
                    className="p-16 text-center"
                  >

                    <div className="flex flex-col items-center justify-center gap-3 text-slate-500">

                      <RefreshCw
                        size={28}
                        className="animate-spin"
                      />

                      Loading Customers...

                    </div>

                  </td>

                </tr>

              )}

              {/* ==================================================
                  EMPTY
              ================================================== */}

              {!loading &&
                filteredCustomers.length ===
                  0 && (

                  <tr>

                    <td
                      colSpan={7}
                      className="p-16 text-center text-slate-500"
                    >

                      No Customers Found

                    </td>

                  </tr>

                )}

              {/* ==================================================
                  CUSTOMERS
              ================================================== */}

              {!loading &&
                filteredCustomers.map(
                  (customer) => (

                    <tr
                      key={
                        customer._id
                      }
                      className="border-t border-slate-100 transition hover:bg-slate-50"
                    >

                      {/* CUSTOMER */}

                      <td className="p-4">

                        <div className="flex items-center gap-4">

                          {customer.avatar ? (

                            <img
                              src={
                                customer.avatar
                              }
                              alt={`${customer.firstName} ${customer.lastName}`}
                              className="h-14 w-14 rounded-full border object-cover"
                            />

                          ) : (

                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">

                              {customer.firstName
                                ?.charAt(
                                  0
                                )
                                .toUpperCase()}

                            </div>

                          )}

                          <div>

                            <h4 className="font-semibold text-slate-800">

                              {customer.firstName}{" "}
                              {customer.lastName}

                            </h4>

                            <p className="text-sm text-slate-500">

                              ID:{" "}
                              {customer._id.slice(
                                -8
                              )}

                            </p>

                          </div>

                        </div>

                      </td>

                      {/* CONTACT */}

                      <td className="p-4">

                        <div className="space-y-2">

                          <div className="flex items-center gap-2 text-sm">

                            <Mail
                              size={15}
                              className="text-slate-400"
                            />

                            <span>
                              {
                                customer.email
                              }
                            </span>

                          </div>

                          <div className="flex items-center gap-2 text-sm">

                            <Phone
                              size={15}
                              className="text-slate-400"
                            />

                            <span>
                              {
                                customer.phone
                              }
                            </span>

                          </div>

                        </div>

                      </td>

                      {/* ORDERS */}

                      <td className="p-4 text-center font-semibold">

                        {
                          customer.totalOrders ??
                          0
                        }

                      </td>

                      {/* TOTAL SPENT */}

                      <td className="p-4 text-right font-semibold">

                        ₹
                        {(
                          customer.totalSpent ??
                          0
                        ).toLocaleString(
                          "en-IN"
                        )}

                      </td>

                      {/* STATUS */}

                      <td className="p-4 text-center">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            customer.isActive !==
                              false
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >

                          {customer.isActive !==
                          false
                            ? "ACTIVE"
                            : "BLOCKED"}

                        </span>

                      </td>

                      {/* JOINED */}

                      <td className="p-4 text-center text-sm text-slate-500">

                        {new Date(
                          customer.createdAt
                        ).toLocaleDateString(
                          "en-IN"
                        )}

                      </td>

                      {/* ACTION */}

                      <td className="p-4">

                        <div className="flex justify-center">

                          <Link
                            to={`/customers/${customer._id}`}
                            title="View Customer"
                            className="rounded-lg p-2 transition hover:bg-slate-100"
                          >

                            <Eye
                              size={18}
                            />

                          </Link>

                        </div>

                      </td>

                    </tr>

                  )
                )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Customers;