import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
  Link,
} from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  Wallet,
  Calendar,
  Shield,
  Eye,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Address {
  _id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  isDefault: boolean;
}

interface Order {
  _id: string;

  /*
   * Your current Order model uses _id.
   * orderNumber / totalAmount / paymentStatus
   * are supported if your API provides them.
   */
  orderNumber?: string;

  total?: number;

  totalAmount?: number;

  paymentMethod?: string;

  paymentStatus?: string;

  status: string;

  createdAt: string;
}

interface Customer {
  _id: string;

  firstName?: string;

  lastName?: string;

  name?: string;

  email: string;

  phone: string;

  avatar?: string;

  isActive?: boolean;

  status?: "ACTIVE" | "BLOCKED";

  totalOrders: number;

  totalSpent: number;

  wishlistCount: number;

  createdAt: string;

  addresses: Address[];

  orders: Order[];
}

const CustomerDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [customer, setCustomer] =
    useState<Customer | null>(null);

  /* ============================================================
     LOAD CUSTOMER
  ============================================================ */

  const loadCustomer = async () => {
    if (!id) {
      toast.error(
        "Customer ID is missing."
      );

      navigate("/customers");

      return;
    }

    try {
      setLoading(true);

      /*
       * CUSTOMER DETAILS USES ID
       *
       * GET /api/customers/:id
       */

      const res =
        await api.get(
          `/customers/${id}`
        );

      console.log(
        "CUSTOMER DETAILS:",
        res.data
      );

      const data =
        res.data?.data;

      if (data?.customer) {
        setCustomer(
          data.customer
        );
      } else {
        setCustomer(data);
      }

    } catch (error: any) {
      console.error(
        "Load customer error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load customer."
      );

      navigate("/customers");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomer();
  }, [id]);

  /* ============================================================
     LOADING
  ============================================================ */

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        <div className="text-slate-500">
          Loading customer...
        </div>

      </div>
    );
  }

  if (!customer) {
    return null;
  }

  const fullName =
    customer.name ||
    `${customer.firstName || ""} ${
      customer.lastName || ""
    }`.trim() ||
    "Customer";

  const customerStatus =
    customer.status ||
    (customer.isActive !== false
      ? "ACTIVE"
      : "BLOCKED");

  /* ============================================================
     PAGE
  ============================================================ */

  return (
    <div className="space-y-8">

      {/* ========================================================
          HEADER
      ======================================================== */}

      <div className="flex items-center gap-4">

        <button
          type="button"
          onClick={() =>
            navigate("/customers")
          }
          className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100"
        >

          <ArrowLeft
            size={20}
          />

        </button>

        <div>

          <h1 className="text-4xl font-bold text-slate-900">
            Customer Details
          </h1>

          <p className="mt-2 text-slate-500">
            View customer profile and purchase history.
          </p>

        </div>

      </div>

      {/* ========================================================
          MAIN
      ======================================================== */}

      <div className="grid gap-8 lg:grid-cols-3">

        {/* ======================================================
            LEFT
        ====================================================== */}

        <div className="space-y-8">

          {/* PROFILE */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="flex flex-col items-center">

              {customer.avatar ? (

                <img
                  src={
                    customer.avatar
                  }
                  alt={fullName}
                  className="h-32 w-32 rounded-full border object-cover"
                />

              ) : (

                <div className="flex h-32 w-32 items-center justify-center rounded-full bg-emerald-100 text-4xl font-bold text-emerald-700">

                  {fullName
                    .charAt(0)
                    .toUpperCase()}

                </div>

              )}

              <h2 className="mt-5 text-2xl font-bold">
                {fullName}
              </h2>

              <span
                className={`mt-3 rounded-full px-4 py-1 text-xs font-semibold ${
                  customerStatus ===
                  "ACTIVE"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}
              >

                {
                  customerStatus
                }

              </span>

            </div>

            {/* CONTACT */}

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3">

                <Mail
                  size={18}
                  className="text-slate-500"
                />

                <span className="break-all">
                  {customer.email}
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Phone
                  size={18}
                  className="text-slate-500"
                />

                <span>
                  {customer.phone}
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Calendar
                  size={18}
                  className="text-slate-500"
                />

                <span>
                  Joined{" "}
                  {new Date(
                    customer.createdAt
                  ).toLocaleDateString(
                    "en-IN"
                  )}
                </span>

              </div>

            </div>

          </div>

          {/* ====================================================
              STATISTICS
          ==================================================== */}

          <div className="grid gap-5">

            {/* ORDERS */}

            <div className="rounded-3xl bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">

                <ShoppingBag
                  className="text-emerald-600"
                />

                <div>

                  <p className="text-sm text-slate-500">
                    Total Orders
                  </p>

                  <h3 className="text-3xl font-bold">

                    {
                      customer.totalOrders ??
                      0
                    }

                  </h3>

                </div>

              </div>

            </div>

            {/* SPENT */}

            <div className="rounded-3xl bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">

                <Wallet
                  className="text-blue-600"
                />

                <div>

                  <p className="text-sm text-slate-500">
                    Total Spent
                  </p>

                  <h3 className="text-3xl font-bold">

                    ₹
                    {(
                      customer.totalSpent ??
                      0
                    ).toLocaleString(
                      "en-IN"
                    )}

                  </h3>

                </div>

              </div>

            </div>

            {/* WISHLIST */}

            <div className="rounded-3xl bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">

                <Shield
                  className="text-orange-600"
                />

                <div>

                  <p className="text-sm text-slate-500">
                    Wishlist
                  </p>

                  <h3 className="text-3xl font-bold">

                    {
                      customer.wishlistCount ??
                      0
                    }

                  </h3>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ======================================================
            RIGHT
        ====================================================== */}

        <div className="space-y-8 lg:col-span-2">

          {/* ====================================================
              ADDRESSES
          ==================================================== */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <MapPin
                size={22}
              />

              <h2 className="text-2xl font-semibold">
                Saved Addresses
              </h2>

            </div>

            <div className="grid gap-5 md:grid-cols-2">

              {customer.addresses?.length >
              0 ? (

                customer.addresses.map(
                  (address) => (

                    <div
                      key={
                        address._id
                      }
                      className="rounded-2xl border p-5"
                    >

                      <div className="mb-4 flex items-center justify-between">

                        <h4 className="font-semibold">
                          {
                            address.name
                          }
                        </h4>

                        {address.isDefault && (

                          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                            Default
                          </span>

                        )}

                      </div>

                      <p className="text-sm text-slate-600">
                        {
                          address.phone
                        }
                      </p>

                      <p className="mt-3 text-sm text-slate-600">
                        {
                          address.address
                        }
                      </p>

                      <p className="text-sm text-slate-600">
                        {
                          address.city
                        }
                        ,{" "}
                        {
                          address.state
                        }
                      </p>

                      <p className="text-sm text-slate-600">
                        {
                          address.country
                        }{" "}
                        -{" "}
                        {
                          address.pincode
                        }
                      </p>

                    </div>

                  )
                )

              ) : (

                <div className="col-span-2 rounded-xl border border-dashed p-10 text-center text-slate-500">

                  No Saved Address

                </div>

              )}

            </div>

          </div>

          {/* ====================================================
              ORDERS
          ==================================================== */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6">

              <h2 className="text-2xl font-semibold">
                Recent Orders
              </h2>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full min-w-[700px]">

                <thead className="border-b">

                  <tr>

                    <th className="pb-4 text-left">
                      Order
                    </th>

                    <th className="pb-4 text-center">
                      Amount
                    </th>

                    <th className="pb-4 text-center">
                      Payment
                    </th>

                    <th className="pb-4 text-center">
                      Status
                    </th>

                    <th className="pb-4 text-center">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {customer.orders?.length >
                  0 ? (

                    customer.orders.map(
                      (order) => {

                        const amount =
                          order.total ??
                          order.totalAmount ??
                          0;

                        const payment =
                          order.paymentStatus ??
                          order.paymentMethod ??
                          "N/A";

                        const orderLabel =
                          order.orderNumber ||
                          order._id
                            .slice(-8)
                            .toUpperCase();

                        return (

                          <tr
                            key={
                              order._id
                            }
                            className="border-b"
                          >

                            {/* ORDER */}

                            <td className="py-5">

                              <div>

                                <h4 className="font-semibold">
                                  #
                                  {
                                    orderLabel
                                  }
                                </h4>

                                <p className="text-sm text-slate-500">
                                  {new Date(
                                    order.createdAt
                                  ).toLocaleDateString(
                                    "en-IN"
                                  )}
                                </p>

                              </div>

                            </td>

                            {/* AMOUNT */}

                            <td className="text-center font-semibold">

                              ₹
                              {amount.toLocaleString(
                                "en-IN"
                              )}

                            </td>

                            {/* PAYMENT */}

                            <td className="text-center">

                              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">

                                {
                                  payment
                                }

                              </span>

                            </td>

                            {/* STATUS */}

                            <td className="text-center">

                              <span
                                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                  order.status ===
                                  "DELIVERED"
                                    ? "bg-emerald-100 text-emerald-700"
                                    : order.status ===
                                      "CANCELLED"
                                    ? "bg-red-100 text-red-700"
                                    : "bg-blue-100 text-blue-700"
                                }`}
                              >

                                {
                                  order.status
                                }

                              </span>

                            </td>

                            {/* ACTION */}

                            <td className="text-center">

                              <Link
                                to={`/orders/${order._id}`}
                                title="View Order"
                                className="inline-flex rounded-lg p-2 transition hover:bg-slate-100"
                              >

                                <Eye
                                  size={18}
                                />

                              </Link>

                            </td>

                          </tr>

                        );
                      }
                    )

                  ) : (

                    <tr>

                      <td
                        colSpan={5}
                        className="py-10 text-center text-slate-500"
                      >

                        No Orders Found

                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default CustomerDetails;