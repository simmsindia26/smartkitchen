import { useEffect, useState } from "react";
import {
  FiEdit2,
  FiMapPin,
  FiPlus,
  FiStar,
  FiTrash2,
  FiX,
  FiCheck,
  FiHome,
  FiBriefcase,
} from "react-icons/fi";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

interface Address {
  _id: string;
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  landmark: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  type: "HOME" | "WORK" | "OTHER";
  isDefault: boolean;
}

interface AddressForm {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  landmark: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  type: "HOME" | "WORK" | "OTHER";
  isDefault: boolean;
}

const emptyAddress: AddressForm = {
  fullName: "",
  phone: "",
  email: "",
  addressLine1: "",
  addressLine2: "",
  landmark: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
  type: "HOME",
  isDefault: false,
};

const Addresses = () => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);
  const [form, setForm] = useState<AddressForm>(emptyAddress);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    try {
      const res = await api.get("/addresses");
      setAddresses(res.data.data || []);
    } catch {
      toast.error("Unable to load addresses.");
    }
  };

  const openCreate = () => {
    setEditing(null);
    setForm({ ...emptyAddress });
    setShowModal(true);
  };

  const openEdit = (address: Address) => {
    setEditing(address);

    setForm({
      fullName: address.fullName || "",
      phone: address.phone || "",
      email: address.email || "",
      addressLine1: address.addressLine1 || "",
      addressLine2: address.addressLine2 || "",
      landmark: address.landmark || "",
      city: address.city || "",
      state: address.state || "",
      country: address.country || "India",
      pincode: address.pincode || "",
      type: address.type || "HOME",
      isDefault: address.isDefault || false,
    });

    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    setEditing(null);
    setForm({ ...emptyAddress });
  };

  const updateField = (
    field: keyof AddressForm,
    value: string | boolean
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const saveAddress = async () => {
    if (!form.fullName.trim()) {
      toast.error("Please enter the full name.");
      return;
    }

    if (!form.phone.trim()) {
      toast.error("Please enter the phone number.");
      return;
    }

    if (!form.addressLine1.trim()) {
      toast.error("Please enter the address.");
      return;
    }

    if (!form.city.trim()) {
      toast.error("Please enter the city.");
      return;
    }

    if (!form.state.trim()) {
      toast.error("Please enter the state.");
      return;
    }

    if (!form.pincode.trim()) {
      toast.error("Please enter the pincode.");
      return;
    }

    try {
      setSaving(true);

      if (editing) {
        await api.put(`/addresses/${editing._id}`, form);
        toast.success("Address updated successfully.");
      } else {
        await api.post("/addresses", form);
        toast.success("Address added successfully.");
      }

      setShowModal(false);
      setEditing(null);
      setForm({ ...emptyAddress });

      await loadAddresses();
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Unable to save address."
      );
    } finally {
      setSaving(false);
    }
  };

  const removeAddress = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this address?")) {
      return;
    }

    try {
      await api.delete(`/addresses/${id}`);
      toast.success("Address deleted.");
      await loadAddresses();
    } catch {
      toast.error("Unable to delete address.");
    }
  };

  const makeDefault = async (id: string) => {
    try {
      await api.patch(`/addresses/${id}/default`);
      toast.success("Default address updated.");
      await loadAddresses();
    } catch {
      toast.error("Unable to update default address.");
    }
  };

  const getAddressIcon = (type: Address["type"]) => {
    if (type === "HOME") {
      return <FiHome className="h-5 w-5" />;
    }

    if (type === "WORK") {
      return <FiBriefcase className="h-5 w-5" />;
    }

    return <FiMapPin className="h-5 w-5" />;
  };

  return (
    <div className="min-h-screen bg-[#0C0D0E] text-white">
      {/* Header */}
      <section className="border-b border-white/10 bg-[#E59819]/15 text-[#E59819]">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-px w-8 bg-[#C6A548]" />

                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E59819]">
                  Delivery Details
                </span>
              </div>

              <h1
                className="text-4xl font-semibold text-white md:text-5xl"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Saved Addresses
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#9CA3AF]">
                Manage your delivery locations and keep your checkout simple
                and convenient.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={openCreate}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E59819] text-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1F372A]"
              >
                <FiPlus className="h-4 w-4" />
                Add Address
              </button>

              <button
                onClick={() => navigate("/checkout")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C6A548] bg-[#C6A548] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#B5963D]"
              >
                Continue to Checkout
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Address Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        {addresses.length === 0 ? (
          <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-[#13151A]/90 px-6 py-16 text-center shadow-2xl backdrop-blur-xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
              <FiMapPin className="h-7 w-7" />
            </div>

            <h2
              className="mt-6 text-2xl font-semibold text-white"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              No Saved Addresses
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#9CA3AF]">
              Add your first delivery address so you can enjoy a smoother
              checkout experience.
            </p>

            <button
              onClick={openCreate}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#E59819] text-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1F372A]"
            >
              <FiPlus className="h-4 w-4" />
              Add Your First Address
            </button>
          </div>
        ) : (
          <>
            <div className="mb-7 flex items-center justify-between">
              <div>
                <h2
                  className="text-2xl font-semibold text-white"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Your Addresses
                </h2>

                <p className="mt-1 text-sm text-[#7A806F]">
                  {addresses.length} saved{" "}
                  {addresses.length === 1 ? "address" : "addresses"}
                </p>
              </div>

              <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#C6A548] sm:flex">
                <FiMapPin className="h-5 w-5" />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {addresses.map((address) => (
                <div
                  key={address._id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#13151A]/90 p-6 shadow-xl backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-white/20"
                >
                  {/* Top accent */}
                  <div className="absolute left-0 right-0 top-0 h-1 bg-[#E59819]/15 text-[#E59819]">
                    <div
                      className={`h-full transition-all duration-300 ${
                        address.isDefault
                          ? "w-full bg-[#C6A548]"
                          : "w-0 bg-[#E59819] text-black group-hover:w-1/3"
                      }`}
                    />
                  </div>

                  {/* Default badge */}
                  {address.isDefault && (
                    <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-[#E59819]/15 text-[#E59819] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#E59819]">
                      <FiStar className="h-3 w-3 fill-current" />
                      Default
                    </span>
                  )}

                  <div>
                    {/* Address Type */}
                    <div className="mb-6 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
                        {getAddressIcon(address.type)}
                      </div>

                      <div>
                        <h3
                          className="text-xl font-semibold text-white"
                          style={{ fontFamily: "Playfair Display, serif" }}
                        >
                          {address.type === "HOME"
                            ? "Home"
                            : address.type === "WORK"
                              ? "Work"
                              : "Other"}
                        </h3>

                        <p className="text-xs text-[#9CA3AF]">
                          Delivery address
                        </p>
                      </div>
                    </div>

                    {/* Address Details */}
                    <div className="space-y-1.5 text-sm">
                      <p className="font-semibold text-white">
                        {address.fullName}
                      </p>

                      <p className="text-[#9CA3AF]">{address.phone}</p>

                      {address.email && (
                        <p className="break-all text-[#9CA3AF]">
                          {address.email}
                        </p>
                      )}

                      <div className="pt-3 leading-6 text-[#5F685E]">
                        <p>{address.addressLine1}</p>

                        {address.addressLine2 && (
                          <p>{address.addressLine2}</p>
                        )}

                        {address.landmark && (
                          <p className="text-[#9CA3AF]">
                            Landmark: {address.landmark}
                          </p>
                        )}

                        <p>
                          {address.city}, {address.state}
                        </p>

                        <p>
                          {address.country} - {address.pincode}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
                    {!address.isDefault && (
                      <button
                        onClick={() => makeDefault(address._id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0C0D0E] px-3 py-2 text-xs font-semibold text-[#9CA3AF] transition hover:border-[#C6A548] hover:bg-[#E59819]/15 text-[#E59819] hover:text-white"
                      >
                        <FiStar className="h-3.5 w-3.5" />
                        Set Default
                      </button>
                    )}

                    <button
                      onClick={() => openEdit(address)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0C0D0E] px-3 py-2 text-xs font-semibold text-[#9CA3AF] transition hover:border-[#6C7E32] hover:bg-[#E59819]/15 text-[#E59819] hover:text-white"
                    >
                      <FiEdit2 className="h-3.5 w-3.5" />
                      Edit
                    </button>

                    <button
                      onClick={() => removeAddress(address._id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                    >
                      <FiTrash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#13151A] text-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-white/[0.08] bg-white/[0.03] px-6 py-5 md:px-8">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E59819]">
                  Delivery Details
                </span>

                <h2
                  className="mt-1 text-2xl font-semibold text-white md:text-3xl"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  {editing ? "Edit Address" : "Add New Address"}
                </h2>

                <p className="mt-1 text-xs text-[#7A806F]">
                  Keep your delivery information up to date.
                </p>
              </div>

              <button
                onClick={closeModal}
                disabled={saving}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white text-[#9CA3AF] transition hover:bg-[#E59819] text-black hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Close"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="max-h-[calc(92vh-155px)] overflow-y-auto px-6 py-6 md:px-8">
              <div className="grid gap-5 md:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    Full Name
                  </label>

                  <input
                    placeholder="Enter full name"
                    value={form.fullName}
                    onChange={(e) =>
                      updateField("fullName", e.target.value)
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    Phone Number
                  </label>

                  <input
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>

                {/* Email */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>

                {/* Address Line 1 */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    Address Line 1
                  </label>

                  <textarea
                    rows={2}
                    placeholder="Street, building, area"
                    value={form.addressLine1}
                    onChange={(e) =>
                      updateField("addressLine1", e.target.value)
                    }
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>

                {/* Address Line 2 */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    Address Line 2
                    <span className="ml-1 font-normal normal-case text-[#9A9F96]">
                      (Optional)
                    </span>
                  </label>

                  <input
                    placeholder="Apartment, suite, unit, etc."
                    value={form.addressLine2}
                    onChange={(e) =>
                      updateField("addressLine2", e.target.value)
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>

                {/* Landmark */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    Landmark
                    <span className="ml-1 font-normal normal-case text-[#9A9F96]">
                      (Optional)
                    </span>
                  </label>

                  <input
                    placeholder="Nearby landmark"
                    value={form.landmark}
                    onChange={(e) =>
                      updateField("landmark", e.target.value)
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>

                {/* City */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    City
                  </label>

                  <input
                    placeholder="City"
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>

                {/* State */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    State
                  </label>

                  <input
                    placeholder="State"
                    value={form.state}
                    onChange={(e) => updateField("state", e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>

                {/* Country */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    Country
                  </label>

                  <input
                    placeholder="Country"
                    value={form.country}
                    onChange={(e) =>
                      updateField("country", e.target.value)
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>

                {/* Pincode */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    Pincode
                  </label>

                  <input
                    placeholder="751001"
                    value={form.pincode}
                    onChange={(e) =>
                      updateField("pincode", e.target.value)
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  />
                </div>

                {/* Address Type */}
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                    Address Type
                  </label>

                  <select
                    value={form.type}
                    onChange={(e) =>
                      updateField(
                        "type",
                        e.target.value as AddressForm["type"]
                      )
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#0C0D0E] px-4 py-3 text-sm text-white outline-none transition focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                  >
                    <option value="HOME">Home</option>
                    <option value="WORK">Work</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                {/* Default */}
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-[#E59819]/15 text-[#E59819] px-4 py-3.5">
                  <input
                    type="checkbox"
                    checked={form.isDefault}
                    onChange={(e) =>
                      updateField("isDefault", e.target.checked)
                    }
                    className="h-4 w-4 accent-[#E59819]"
                  />

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Make Default Address
                    </p>

                    <p className="mt-0.5 text-[11px] text-[#7A806F]">
                      Use this address automatically at checkout.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-white/[0.08] bg-[#0C0D0E] px-6 py-5 sm:flex-row sm:justify-end md:px-8">
              <button
                onClick={closeModal}
                disabled={saving}
                className="rounded-xl border border-white/10 bg-white px-6 py-3 text-sm font-semibold text-[#9CA3AF] transition hover:bg-[#E59819]/15 text-[#E59819] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={saveAddress}
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E59819] text-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1F372A] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Saving...
                  </>
                ) : (
                  <>
                    <FiCheck className="h-4 w-4" />
                    {editing ? "Update Address" : "Save Address"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Addresses;