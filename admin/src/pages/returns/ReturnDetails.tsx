import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Package,
  IndianRupee,
  Calendar,
  Image as ImageIcon,
  FileText,
  Truck,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface ReturnItem {
  product: {
    _id: string;
    name: string;
    images: string[];
    sku: string;
  };

  variant?: string;

  quantity: number;

  price: number;

  reason: string;
}

interface Timeline {
  status: string;

  note?: string;

  updatedBy?: {
    name: string;
  };

  createdAt: string;
}

interface ReturnDetails {
  _id: string;

  returnNumber: string;

  orderNumber: string;

  customer: {
    name: string;
    email: string;
    phone: string;
  };

  status: string;

  refundStatus: string;

  refundAmount: number;

  paymentMethod: string;

  adminNotes?: string;

  customerReason: string;

  pickupAddress: string;

  images: string[];

  items: ReturnItem[];

  timeline: Timeline[];
}

const ReturnDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [data, setData] =
    useState<ReturnDetails | null>(null);

  const [status, setStatus] =
    useState("");

  const [refundStatus, setRefundStatus] =
    useState("");

  const [adminNotes, setAdminNotes] =
    useState("");

  useEffect(() => {
    loadReturn();
  }, []);

  const loadReturn = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        `/returns/${id}`
      );

      const item = res.data.data;

      setData(item);

      setStatus(item.status);

      setRefundStatus(
        item.refundStatus
      );

      setAdminNotes(
        item.adminNotes || ""
      );
    } catch {
      toast.error(
        "Unable to load return request."
      );

      navigate("/returns");
    } finally {
      setLoading(false);
    }
  };

  const updateReturn = async () => {
    try {
      setSaving(true);

      await api.patch(
        `/returns/${id}`,
        {
          status,
          refundStatus,
          adminNotes,
        }
      );

      toast.success(
        "Return updated successfully."
      );

      loadReturn();
    } catch {
      toast.error(
        "Unable to update return."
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

  if (!data) return null;

  return (
    <div className="space-y-8">

      <div className="flex items-center gap-4">

        <button
          onClick={() =>
            navigate("/returns")
          }
          className="rounded-xl border p-3 hover:bg-slate-100"
        >
          <ArrowLeft size={20} />
        </button>

        <div>

          <h1 className="text-4xl font-bold">
            Return Details
          </h1>

          <p className="mt-2 text-slate-500">
            Return #{data.returnNumber}
          </p>

        </div>

      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        <div className="space-y-8 lg:col-span-2">

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <h2 className="text-2xl font-bold">
                  Order #{data.orderNumber}
                </h2>

                <p className="mt-2 text-slate-500">
                  Return ID : {data.returnNumber}
                </p>

              </div>

              <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                {data.status.replaceAll(
                  "_",
                  " "
                )}
              </span>

            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">

              <div className="rounded-2xl border p-5">

                <User className="mb-3 text-blue-600" />

                <p className="text-sm text-slate-500">
                  Customer
                </p>

                <h3 className="mt-2 font-semibold">
                  {data.customer.name}
                </h3>

                <p className="text-sm text-slate-500">
                  {data.customer.phone}
                </p>

                <p className="text-sm text-slate-500">
                  {data.customer.email}
                </p>

              </div>

              <div className="rounded-2xl border p-5">

                <IndianRupee className="mb-3 text-emerald-600" />

                <p className="text-sm text-slate-500">
                  Refund Amount
                </p>

                <h3 className="mt-2 text-3xl font-bold">
                  ₹{data.refundAmount}
                </h3>

                <p className="text-sm text-slate-500">
                  {data.paymentMethod}
                </p>

              </div>

              <div className="rounded-2xl border p-5">

                <Truck className="mb-3 text-orange-600" />

                <p className="text-sm text-slate-500">
                  Pickup Address
                </p>

                <p className="mt-2 text-sm leading-6">
                  {data.pickupAddress}
                </p>

              </div>

            </div>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold">

              <Package size={22} />

              Returned Products

            </h2>

            <div className="space-y-5">
                              {data.items.map((item, index) => (

                <div
                  key={index}
                  className="flex items-center gap-5 rounded-2xl border p-5"
                >

                  <img
                    src={
                      item.product.images?.[0] ||
                      "/placeholder.png"
                    }
                    alt={item.product.name}
                    className="h-24 w-24 rounded-xl border object-cover"
                  />

                  <div className="flex-1">

                    <h3 className="text-lg font-semibold">
                      {item.product.name}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      SKU : {item.product.sku}
                    </p>

                    {item.variant && (
                      <p className="text-sm text-slate-500">
                        Variant : {item.variant}
                      </p>
                    )}

                    <div className="mt-3 flex gap-6 text-sm">

                      <span>
                        Qty :
                        <strong className="ml-1">
                          {item.quantity}
                        </strong>
                      </span>

                      <span>
                        Price :
                        <strong className="ml-1">
                          ₹{item.price}
                        </strong>
                      </span>

                    </div>

                    <div className="mt-3 rounded-xl bg-slate-100 p-3 text-sm">

                      <strong>
                        Return Reason :
                      </strong>

                      <p className="mt-1">
                        {item.reason}
                      </p>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-5 flex items-center gap-2 text-2xl font-semibold">

              <FileText size={22} />

              Customer Explanation

            </h2>

            <div className="rounded-2xl border p-5 leading-7">

              {data.customerReason}

            </div>

          </div>

          {data.images?.length > 0 && (

            <div className="rounded-3xl bg-white p-8 shadow-sm">

              <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold">

                <ImageIcon size={22} />

                Uploaded Images

              </h2>

              <div className="grid gap-5 md:grid-cols-3">

                {data.images.map((image, index) => (

                  <img
                    key={index}
                    src={image}
                    alt=""
                    className="aspect-square rounded-2xl border object-cover"
                  />

                ))}

              </div>

            </div>

          )}

        </div>

        <div className="space-y-8">

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-xl font-semibold">

              Update Return

            </h2>

            <div className="space-y-5">

              <div>

                <label className="mb-2 block font-medium">
                  Return Status
                </label>

                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value)
                  }
                  className="h-12 w-full rounded-xl border px-4"
                >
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

              <div>

                <label className="mb-2 block font-medium">
                  Refund Status
                </label>

                <select
                  value={refundStatus}
                  onChange={(e) =>
                    setRefundStatus(
                      e.target.value
                    )
                  }
                  className="h-12 w-full rounded-xl border px-4"
                >
                  <option value="PENDING">
                    Pending
                  </option>

                  <option value="PROCESSING">
                    Processing
                  </option>

                  <option value="COMPLETED">
                    Completed
                  </option>

                  <option value="REJECTED">
                    Rejected
                  </option>

                </select>

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Admin Notes
                </label>

                <textarea
                  rows={5}
                  value={adminNotes}
                  onChange={(e) =>
                    setAdminNotes(
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border p-4"
                />

              </div>

              <button
                onClick={updateReturn}
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-white disabled:opacity-60"
              >
                {saving && (
                  <Loader2
                    size={18}
                    className="animate-spin"
                  />
                )}

                Update Return

              </button>

            </div>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">

              <Calendar size={20} />

              Timeline

            </h2>

            <div className="space-y-5">

              {data.timeline?.length ? (

                data.timeline.map(
                  (item, index) => (

                    <div
                      key={index}
                      className="relative border-l-2 border-slate-200 pl-5"
                    >

                      <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-blue-600" />

                      <h4 className="font-semibold">
                        {item.status.replaceAll(
                          "_",
                          " "
                        )}
                      </h4>

                      <p className="mt-1 text-sm text-slate-500">
                        {new Date(
                          item.createdAt
                        ).toLocaleString()}
                      </p>

                      {item.updatedBy && (

                        <p className="mt-1 text-sm">
                          Updated By :
                          <strong>
                            {" "}
                            {
                              item.updatedBy
                                .name
                            }
                          </strong>
                        </p>

                      )}

                      {item.note && (

                        <p className="mt-2 rounded-lg bg-slate-100 p-3 text-sm">
                          {item.note}
                        </p>

                      )}

                    </div>

                  )
                )

              ) : (

                <p className="text-slate-500">
                  No activity found.
                </p>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ReturnDetails;