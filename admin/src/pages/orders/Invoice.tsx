import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import api from "../../services/api";

interface OrderItem {
  product?: {
    _id: string;
    name: string;
    slug: string;
    images: {
      url: string;
    }[];
  };

  name: string;
  image: string;
  quantity: number;
  price: number;
  subtotal: number;
}

interface Order {
  _id: string;

  invoiceNumber?: string;

  items: OrderItem[];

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

  paymentStatus: string;

  status: string;

  subtotal: number;

  shippingCharge: number;

  discount?: number;

  tax?: number;

  total: number;

  createdAt: string;
}

const Invoice = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [order, setOrder] =
    useState<Order | null>(null);

  useEffect(() => {
    if (id) {
      loadOrder();
    }
  }, [id]);

  const loadOrder = async () => {
    try {
      const res =
        await api.get(`/orders/${id}`);

      setOrder(res.data.data);
    } catch {
      toast.error("Unable to load invoice.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading Invoice...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex h-screen items-center justify-center">
        Invoice Not Found
      </div>
    );
  }

  return (
    <div className="bg-slate-100 py-10">

      <div className="mx-auto max-w-6xl rounded-xl bg-white p-10 shadow-xl">

        {/* Buttons */}

        <div className="mb-10 flex justify-end gap-4 print:hidden">

          <button
            onClick={() => navigate(`/orders/${order._id}`)}
            className="rounded-xl border px-6 py-3 font-medium hover:bg-slate-100"
          >
            Back
          </button>

          <button
            onClick={() => window.print()}
            className="rounded-xl bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-700"
          >
            Print Invoice
          </button>

        </div>

        {/* ================= HEADER ================= */}

        <div className="flex items-start justify-between border-b pb-8">

          <div>

            <h1 className="text-4xl font-bold">
              BEYOND WASTE
            </h1>

            <p className="mt-3 text-slate-500">
              Bhubaneswar, Odisha
            </p>

            <p className="text-slate-500">
              support@beyondwaste.in
            </p>

            <p className="text-slate-500">
              GSTIN : XXXXXXXXXXXXXX
            </p>

          </div>

          <div className="text-right">

            <h2 className="text-5xl font-bold tracking-widest text-slate-800">
              INVOICE
            </h2>

            <div className="mt-6 space-y-2">

              <p>

                <span className="font-semibold">
                  Invoice No :
                </span>{" "}

                {order.invoiceNumber ||
                  `INV-${order._id.slice(-8).toUpperCase()}`}

              </p>

              <p>

                <span className="font-semibold">
                  Order ID :
                </span>{" "}

                {order._id}

              </p>

              <p>

                <span className="font-semibold">
                  Date :
                </span>{" "}

                {new Date(
                  order.createdAt
                ).toLocaleDateString()}

              </p>

            </div>

          </div>

        </div>

        {/* ================= CUSTOMER ================= */}

        <div className="mt-10 grid gap-10 md:grid-cols-2">

          <div>

            <h3 className="mb-5 text-xl font-bold">
              Bill To
            </h3>

            <div className="space-y-2 text-slate-700">

              <p>
                <strong>Name :</strong>{" "}
                {order.shippingAddress.name}
              </p>

              <p>
                <strong>Phone :</strong>{" "}
                {order.shippingAddress.phone}
              </p>

              <p>
                <strong>Email :</strong>{" "}
                {order.shippingAddress.email}
              </p>

              <p>
                <strong>Address :</strong>{" "}
                {order.shippingAddress.address}
              </p>

              {order.shippingAddress.landmark && (
                <p>
                  <strong>Landmark :</strong>{" "}
                  {order.shippingAddress.landmark}
                </p>
              )}

              <p>
                {order.shippingAddress.city},{" "}
                {order.shippingAddress.state}
              </p>

              <p>
                {order.shippingAddress.pincode}
              </p>

            </div>

          </div>

          <div>

            <h3 className="mb-5 text-xl font-bold">
              Payment Details
            </h3>

            <div className="space-y-2">

              <p>

                <strong>Status :</strong>{" "}

                {order.status}

              </p>

              <p>

                <strong>Payment :</strong>{" "}

                {order.paymentStatus}

              </p>

              <p>

                <strong>Method :</strong>{" "}

                {order.paymentMethod}

              </p>

            </div>

          </div>

        </div>

     {/* ================= PRODUCTS ================= */}

<div className="mt-12">

  <h2 className="mb-6 text-2xl font-bold">
    Ordered Items
  </h2>

  <div className="overflow-hidden rounded-2xl border">

    <table className="w-full">

      <thead className="bg-slate-100">

        <tr>

          <th className="p-4 text-left">
            Product
          </th>

          <th className="p-4 text-center">
            Qty
          </th>

          <th className="p-4 text-right">
            Price
          </th>

          <th className="p-4 text-right">
            Total
          </th>

        </tr>

      </thead>

      <tbody>

        {order.items.map((item) => {

          const image =
            item.product?.images?.[0]?.url ||
            item.image ||
            "https://placehold.co/80x80";

          const name =
            item.product?.name ||
            item.name;

          const slug =
            item.product?.slug;

          return (

            <tr
              key={
                item.product?._id ||
                item.name
              }
              className="border-t"
            >

              <td className="p-4">

                <div className="flex items-center gap-4">

                  <img
                    src={image}
                    alt={name}
                    className="h-20 w-20 rounded-xl border object-cover"
                  />

                  <div>

                    {slug ? (

                      <Link
                        to={`/product/${slug}`}
                        className="font-semibold hover:text-emerald-600"
                      >
                        {name}
                      </Link>

                    ) : (

                      <h3 className="font-semibold">
                        {name}
                      </h3>

                    )}

                  </div>

                </div>

              </td>

              <td className="text-center font-medium">

                {item.quantity}

              </td>

              <td className="pr-6 text-right">

                ₹{item.price.toLocaleString("en-IN")}

              </td>

              <td className="pr-6 text-right font-semibold">

                ₹{item.subtotal.toLocaleString("en-IN")}

              </td>

            </tr>

          );

        })}

      </tbody>

    </table>

  </div>

</div>

{/* ================= SUMMARY ================= */}

<div className="mt-12 flex justify-end">

  <div className="w-full max-w-md rounded-2xl border p-8">

    <h2 className="mb-6 text-2xl font-bold">
      Order Summary
    </h2>

    <div className="space-y-4">

      <div className="flex justify-between">

        <span className="text-slate-600">
          Subtotal
        </span>

        <span className="font-medium">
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

        <span className="font-medium">

          {order.shippingCharge > 0
            ? `₹${order.shippingCharge.toLocaleString(
                "en-IN"
              )}`
            : "FREE"}

        </span>

      </div>

      <div className="flex justify-between">

        <span className="text-slate-600">
          Discount
        </span>

        <span className="font-medium">

          ₹
          {(order.discount || 0).toLocaleString(
            "en-IN"
          )}

        </span>

      </div>

      <div className="flex justify-between">

        <span className="text-slate-600">
          Tax
        </span>

        <span className="font-medium">

          ₹
          {(order.tax || 0).toLocaleString(
            "en-IN"
          )}

        </span>

      </div>

      <hr />

      <div className="flex justify-between text-2xl font-bold">

        <span>

          Grand Total

        </span>

        <span className="text-emerald-700">

          ₹
          {order.total.toLocaleString(
            "en-IN"
          )}

        </span>

      </div>

    </div>

  </div>

</div>

{/* ================= FOOTER ================= */}

<div className="mt-16 border-t pt-10">

  <div className="grid gap-10 md:grid-cols-2">

    {/* Terms */}

    <div>

      <h2 className="mb-4 text-xl font-bold">
        Terms & Conditions
      </h2>

      <ul className="space-y-2 text-sm leading-7 text-slate-600">

        <li>
          • Goods once sold will not be taken back unless damaged during delivery.
        </li>

        <li>
          • Please retain this invoice for warranty and return purposes.
        </li>

        <li>
          • Any dispute is subject to Bhubaneswar jurisdiction.
        </li>

        <li>
          • This is a computer-generated invoice and does not require a physical signature.
        </li>

      </ul>

    </div>

    {/* Signature */}

    <div className="text-right">

      <h2 className="mb-16 text-xl font-bold">
        Authorized Signature
      </h2>

      <div className="inline-block border-t border-slate-400 pt-2">

        <p className="font-semibold">
          Beyond Waste
        </p>

      </div>

    </div>

  </div>

</div>

{/* THANK YOU */}

<div className="mt-16 rounded-2xl bg-emerald-50 p-8 text-center">

  <h2 className="text-3xl font-bold text-emerald-700">

    Thank You!

  </h2>

  <p className="mt-3 text-slate-600">

    We sincerely appreciate your purchase and your support for
    sustainable living.

  </p>

</div>

{/* Bottom */}

<div className="mt-12 border-t pt-6 text-center text-sm text-slate-500">

  Beyond Waste © {new Date().getFullYear()}

  <br />

  www.beyondwaste.in

</div>

      </div>

    </div>
  );
};

export default Invoice;