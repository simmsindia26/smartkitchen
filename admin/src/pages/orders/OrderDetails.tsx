import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Printer,
  Package,
  User,
  MapPin,
  CreditCard,
  Clock,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";
import UpdateStatusModal from "./components/UpdateStatusModal";

interface OrderItem {
  _id: string;

  product: {
    _id: string;
    name: string;
    images: string[];
    sku: string;
  };

  variant?: string;

  quantity: number;

  price: number;

  total: number;
}

interface Order {
  _id: string;

  shippingAddress: {
    name: string;
    phone: string;
    email: string;
    address: string;
    landmark: string;
    city: string;
    state: string;
    pincode: string;
  };

  paymentMethod: string;

  subtotal: number;

  shippingCharge: number;

  total: number;

  status: string;

  createdAt: string;

  updatedAt: string;

  items: {
    _id: string;

    product: {
      _id: string;
      name: string;
      images: {
        url: string;
      }[];
    };

    name: string;

    image: string;

    quantity: number;

    price: number;

    subtotal: number;
  }[];
}
const OrderDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [order, setOrder] =
    useState<Order | null>(null);

  const [statusModal, setStatusModal] =
    useState(false);

  useEffect(() => {
    loadOrder();
  }, []);

  const loadOrder = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        `/orders/${id}`
      );

      setOrder(res.data.data);
    } catch {
      toast.error("Unable to load order.");

      navigate("/orders");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"/>

      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">

          <button
            onClick={() =>
              navigate("/orders")
            }
            className="rounded-xl border p-3 hover:bg-slate-100"
          >
            <ArrowLeft size={20} />
          </button>

          <div>

            <h1 className="text-4xl font-bold">
Order #{order._id.slice(-8).toUpperCase()}
            </h1>

            <p className="mt-2 text-slate-500">
              Placed on{" "}
              {new Date(
                order.createdAt
              ).toLocaleString()}
            </p>

          </div>

        </div>

        <div className="flex gap-3">

          <button
            onClick={() =>
              setStatusModal(true)
            }
            className="rounded-xl bg-blue-600 px-6 py-3 text-white"
          >
            Update Status
          </button>

         <Link
  to={`/orders/invoice/${order._id}`}
  className="w-full rounded-xl bg-emerald-600 py-4 text-center font-semibold text-white hover:bg-emerald-700"
>
  View Invoice
</Link>

        </div>

      </div>

      <div className="grid gap-8 lg:grid-cols-3">
                {/* Left Side */}

        <div className="space-y-8 lg:col-span-2">

          {/* Ordered Products */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <Package size={22} />

              <h2 className="text-2xl font-semibold">
                Ordered Products
              </h2>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="border-b">

                  <tr>

                    <th className="pb-4 text-left">
                      Product
                    </th>

                    <th className="pb-4 text-center">
                      Qty
                    </th>

                    <th className="pb-4 text-right">
                      Price
                    </th>

                    <th className="pb-4 text-right">
                      Total
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {order.items.map((item) => (

                    <tr
                      key={item._id}
                      className="border-b last:border-none"
                    >

                      <td className="py-5">

                        <div className="flex items-center gap-4">

                          <img
                          src={
  item.image ||
  item.product?.images?.[0]?.url ||
  "/placeholder.png"
}
                            className="h-20 w-20 rounded-xl border object-cover"
                          />

                          <div>

                            <h4 className="font-semibold">
                              {item.product.name}
                            </h4>

                           


                          </div>

                        </div>

                      </td>

                      <td className="text-center">

                        {item.quantity}

                      </td>

                      <td className="text-right">

                        ₹
                        {item.price.toLocaleString(
                          "en-IN"
                        )}

                      </td>

                      <td className="text-right font-semibold">

                        ₹
                        {item.subtotal.toLocaleString(
                          "en-IN"
                        )}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* Order Summary */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-2xl font-semibold">
              Order Summary
            </h2>

            <div className="space-y-4">

              <div className="flex justify-between">

                <span className="text-slate-600">
                  Subtotal
                </span>

                <span>
                  ₹
                  {order.subtotal.toLocaleString(
                    "en-IN"
                  )}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-600">
                  Shipping
                </span>

                <span>
                  ₹
                  {order.shippingCharge.toLocaleString(
                    "en-IN"
                  )}
                </span>

              </div>
              <hr />

              <div className="flex justify-between text-xl font-bold">

                <span>
                  Grand Total
                </span>

                <span>
                  ₹
                  {order.total.toLocaleString(
                    "en-IN"
                  )}
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="space-y-8">
                      {/* Customer */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <User size={22} />

              <h2 className="text-xl font-semibold">
                Customer
              </h2>

            </div>

            <div className="space-y-3">

              <div>

                <p className="text-sm text-slate-500">
                  Name
                </p>

                <h4 className="font-semibold">
                  {order.shippingAddress.name}
                </h4>

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Email
                </p>

                <h4>
                  {order.shippingAddress.email}
                </h4>

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Phone
                </p>

                <h4>
                  {order.shippingAddress.phone}
                </h4>

              </div>

            </div>

          </div>

          {/* Shipping */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <MapPin size={22} />

              <h2 className="text-xl font-semibold">
                Shipping Address
              </h2>

            </div>

            <div className="space-y-2">

              <h4 className="font-semibold">
                {order.shippingAddress.name}
              </h4>

              <p>
                {order.shippingAddress.phone}
              </p>

              <p>
                {order.shippingAddress.address}
              </p>

              <p>
                {order.shippingAddress.city},{" "}
                {order.shippingAddress.state}
              </p>

              <p>
                {order.shippingAddress.landmark} -{" "}
              </p>

            </div>

          </div>

          {/* Payment */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <CreditCard size={22} />

              <h2 className="text-xl font-semibold">
                Payment
              </h2>

            </div>

            <div className="space-y-5">

              <div className="flex justify-between">

                <span className="text-slate-500">
                  Method
                </span>

                <span className="font-medium">
                  {order.paymentMethod}
                </span>

              </div>


              <div className="flex justify-between">

                <span className="text-slate-500">
                  Payment Method
                </span>

                <span className="font-mono text-sm">
                  {order.paymentMethod || "-"}
                </span>

              </div>

            </div>

          </div>

          {/* Timeline */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <Clock size={22} />

              <h2 className="text-xl font-semibold">
                Order Timeline
              </h2>

            </div>

            <div className="space-y-6">

              <div className="relative border-l-2 border-emerald-500 pl-6">

                <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-emerald-500"></span>

                <h4 className="font-semibold">
                  Order Placed
                </h4>

                <p className="text-sm text-slate-500">
                  {new Date(
                    order.createdAt
                  ).toLocaleString()}
                </p>

              </div>

              <div className="relative border-l-2 border-blue-500 pl-6">

                <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-blue-500"></span>

                <h4 className="font-semibold">
                  Current Status
                </h4>

                <p className="text-sm font-medium">
                  {order.status}
                </p>

                <p className="text-sm text-slate-500">
                  Updated{" "}
                  {new Date(
                    order.updatedAt
                  ).toLocaleString()}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      <UpdateStatusModal
        open={statusModal}
        order={order}
        onClose={() =>
          setStatusModal(false)
        }
        onUpdated={loadOrder}
      />

    </div>
  );
};

export default OrderDetails;