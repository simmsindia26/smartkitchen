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

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setLoading(true);

      const res = await api.get("/auth/customers");

      setCustomers(res.data.data || []);
    } catch {
      toast.error("Unable to load customers.");
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers =
    customers.filter((customer) => {
      const keyword =
        search.toLowerCase();

      return (
`${customer.firstName} ${customer.lastName}`
          ?.toLowerCase()
          .includes(keyword) ||
        customer.email
          ?.toLowerCase()
          .includes(keyword) ||
        customer.phone
          ?.toLowerCase()
          .includes(keyword)
      );
    });

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Customers
          </h1>

          <p className="mt-2 text-slate-500">
            Manage all registered customers.
          </p>

        </div>

        <button
          onClick={loadCustomers}
          className="flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-100"
        >
          <RefreshCw size={18} />
          Refresh
        </button>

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
          placeholder="Search customer..."
          className="h-12 w-full rounded-xl border pl-11 pr-4"
        />

      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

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
                        {filteredCustomers.map((customer) => (

              <tr
                key={customer._id}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-4">

                  <div className="flex items-center gap-4">

                    {customer.avatar ? (

  <img
    src={customer.avatar}
    className="h-14 w-14 rounded-full border object-cover"
  />

) : (

  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">

    {customer.firstName.charAt(0)}

  </div>

)}

                    <div>

                      <h4 className="font-semibold">
`${customer.firstName} ${customer.lastName}`                      </h4>

                      <p className="text-sm text-slate-500">
                        ID : {customer._id.slice(-8)}
                      </p>

                    </div>

                  </div>

                </td>

                <td className="p-4">

                  <div className="space-y-2">

                    <div className="flex items-center gap-2 text-sm">

                      <Mail
                        size={15}
                        className="text-slate-400"
                      />

                      {customer.email}

                    </div>

                    <div className="flex items-center gap-2 text-sm">

                      <Phone
                        size={15}
                        className="text-slate-400"
                      />

                      {customer.phone}

                    </div>

                  </div>

                </td>

                <td className="p-4 text-center font-semibold">

                  {customer.totalOrders}

                </td>

                <td className="p-4 text-right font-semibold">

                  ₹
                  {customer.totalSpent.toLocaleString(
                    "en-IN"
                  )}

                </td>

                <td className="p-4 text-center text-sm text-slate-500">

                  {new Date(
                    customer.createdAt
                  ).toLocaleDateString()}

                </td>

                <td className="p-4">

                  <div className="flex justify-center">

                    <Link
                      to={`/customers/${customer._id}`}
                      className="rounded-lg p-2 hover:bg-slate-100"
                    >
                      <Eye size={18} />
                    </Link>

                  </div>

                </td>

              </tr>

            ))}

            {!loading &&
              filteredCustomers.length === 0 && (

              <tr>

                <td
                  colSpan={7}
                  className="p-10 text-center text-slate-500"
                >
                  No Customers Found
                </td>

              </tr>

            )}

            {loading && (

              <tr>

                <td
                  colSpan={7}
                  className="p-10 text-center"
                >
                  Loading Customers...
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Customers;