import { useEffect, useState } from "react";
import {
  FiEdit2,
  FiMapPin,
  FiPlus,
  FiStar,
  FiTrash2,
} from "react-icons/fi";
import { toast } from "sonner";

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

const emptyAddress = {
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

  const [addresses, setAddresses] =
    useState<Address[]>([]);

  const [showModal, setShowModal] =
    useState(false);

  const [editing, setEditing] =
    useState<Address | null>(null);

  const [form, setForm] =
    useState<any>(emptyAddress);

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    try {

      const res =
        await api.get("/addresses");

      setAddresses(
        res.data.data || []
      );

    } catch {

      toast.error(
        "Unable to load addresses."
      );

    }
  };

  const openCreate = () => {

    setEditing(null);

    setForm(emptyAddress);

    setShowModal(true);

  };

  const openEdit = (
    address: Address
  ) => {

    setEditing(address);

    setForm(address);

    setShowModal(true);

  };

  const saveAddress = async () => {

    try {

      if (editing) {

        await api.put(
          `/addresses/${editing._id}`,
          form
        );

        toast.success(
          "Address updated."
        );

      } else {

        await api.post(
          "/addresses",
          form
        );

        toast.success(
          "Address added."
        );

      }

      setShowModal(false);

      loadAddresses();

    } catch (err: any) {

      toast.error(
        err.response?.data?.message ||
          "Operation failed."
      );

    }

  };

  const removeAddress = async (
    id: string
  ) => {

    if (
      !window.confirm(
        "Delete this address?"
      )
    )
      return;

    try {

      await api.delete(
        `/addresses/${id}`
      );

      toast.success(
        "Address deleted."
      );

      loadAddresses();

    } catch {

      toast.error(
        "Unable to delete address."
      );

    }

  };

  const makeDefault = async (
    id: string
  ) => {

    try {

      await api.patch(
        `/addresses/${id}/default`
      );

      toast.success(
        "Default address updated."
      );

      loadAddresses();

    } catch {

      toast.error(
        "Unable to update."
      );

    }

  };

  return (
    <section className="container py-20">

  <div className="mb-10 flex items-center justify-between">

    <div>

      <h1
        className="text-5xl font-bold"
        style={{
          fontFamily: "Playfair Display",
        }}
      >
        Saved Addresses
      </h1>

      <p className="mt-3 text-gray-500">
        Manage your delivery addresses.
      </p>

    </div>

    <button
      onClick={openCreate}
      className="flex items-center gap-2 rounded-xl bg-[#315C43] px-6 py-3 font-semibold text-white hover:bg-[#264937]"
    >

      <FiPlus />

      Add Address

    </button>

  </div>

  {addresses.length === 0 ? (

    <div className="rounded-3xl border bg-white p-20 text-center">

      <FiMapPin
        size={70}
        className="mx-auto text-gray-400"
      />

      <h2 className="mt-6 text-3xl font-bold">

        No Saved Addresses

      </h2>

      <p className="mt-4 text-gray-500">

        Add your first delivery address.

      </p>

      <button
        onClick={openCreate}
        className="mt-8 rounded-xl bg-[#315C43] px-8 py-4 font-semibold text-white"
      >
        Add Address
      </button>

    </div>

  ) : (

    <div className="grid gap-8 md:grid-cols-2">

      {addresses.map((address) => (

        <div
          key={address._id}
          className="relative rounded-3xl border bg-white p-8 shadow-sm"
        >

          {address.isDefault && (

            <span className="absolute right-6 top-6 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">

              Default

            </span>

          )}

          <div className="mb-6 flex items-center gap-3">

            <FiMapPin
              className="text-[#315C43]"
              size={22}
            />

            <h3 className="text-xl font-bold">

              {address.type}

            </h3>

          </div>

          <div className="space-y-2 text-gray-700">

            <p className="font-semibold">

              {address.fullName}

            </p>

            <p>

              {address.phone}

            </p>

            {address.email && (

              <p>

                {address.email}

              </p>

            )}

            <p>

              {address.addressLine1}

            </p>

            {address.addressLine2 && (

              <p>

                {address.addressLine2}

              </p>

            )}

            {address.landmark && (

              <p>

                Landmark : {address.landmark}

              </p>

            )}

            <p>

              {address.city},{" "}
              {address.state}

            </p>

            <p>

              {address.country} -{" "}
              {address.pincode}

            </p>

          </div>

          <div className="mt-8 flex flex-wrap gap-3">

            {!address.isDefault && (

              <button
                onClick={() =>
                  makeDefault(
                    address._id
                  )
                }
                className="flex items-center gap-2 rounded-xl border px-4 py-2 hover:bg-gray-100"
              >

                <FiStar />

                Set Default

              </button>

            )}

            <button
              onClick={() =>
                openEdit(address)
              }
              className="flex items-center gap-2 rounded-xl border px-4 py-2 hover:bg-gray-100"
            >

              <FiEdit2 />

              Edit

            </button>

            <button
              onClick={() =>
                removeAddress(
                  address._id
                )
              }
              className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-red-600 hover:bg-red-50"
            >

              <FiTrash2 />

              Delete

            </button>

          </div>

        </div>

      ))}

    </div>

  )}

  {showModal && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">

  <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-8">

    <h2 className="mb-8 text-3xl font-bold">

      {editing
        ? "Edit Address"
        : "Add Address"}

    </h2>

    <div className="grid gap-5 md:grid-cols-2">

      <input
        placeholder="Full Name"
        value={form.fullName}
        onChange={(e) =>
          setForm({
            ...form,
            fullName: e.target.value,
          })
        }
        className="rounded-xl border p-4"
      />

      <input
        placeholder="Phone Number"
        value={form.phone}
        onChange={(e) =>
          setForm({
            ...form,
            phone: e.target.value,
          })
        }
        className="rounded-xl border p-4"
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value,
          })
        }
        className="rounded-xl border p-4 md:col-span-2"
      />

      <textarea
        placeholder="Address Line 1"
        rows={3}
        value={form.addressLine1}
        onChange={(e) =>
          setForm({
            ...form,
            addressLine1: e.target.value,
          })
        }
        className="rounded-xl border p-4 md:col-span-2"
      />

      <input
        placeholder="Address Line 2"
        value={form.addressLine2}
        onChange={(e) =>
          setForm({
            ...form,
            addressLine2: e.target.value,
          })
        }
        className="rounded-xl border p-4 md:col-span-2"
      />

      <input
        placeholder="Landmark"
        value={form.landmark}
        onChange={(e) =>
          setForm({
            ...form,
            landmark: e.target.value,
          })
        }
        className="rounded-xl border p-4 md:col-span-2"
      />

      <input
        placeholder="City"
        value={form.city}
        onChange={(e) =>
          setForm({
            ...form,
            city: e.target.value,
          })
        }
        className="rounded-xl border p-4"
      />

      <input
        placeholder="State"
        value={form.state}
        onChange={(e) =>
          setForm({
            ...form,
            state: e.target.value,
          })
        }
        className="rounded-xl border p-4"
      />

      <input
        placeholder="Country"
        value={form.country}
        onChange={(e) =>
          setForm({
            ...form,
            country: e.target.value,
          })
        }
        className="rounded-xl border p-4"
      />

      <input
        placeholder="Pincode"
        value={form.pincode}
        onChange={(e) =>
          setForm({
            ...form,
            pincode: e.target.value,
          })
        }
        className="rounded-xl border p-4"
      />

      <select
        value={form.type}
        onChange={(e) =>
          setForm({
            ...form,
            type: e.target.value,
          })
        }
        className="rounded-xl border p-4"
      >

        <option value="HOME">
          HOME
        </option>

        <option value="WORK">
          WORK
        </option>

        <option value="OTHER">
          OTHER
        </option>

      </select>

      <label className="flex items-center gap-3 rounded-xl border p-4">

        <input
          type="checkbox"
          checked={form.isDefault}
          onChange={(e) =>
            setForm({
              ...form,
              isDefault:
                e.target.checked,
            })
          }
        />

        Make Default Address

      </label>

    </div>

    <div className="mt-10 flex justify-end gap-4">

      <button
        onClick={() =>
          setShowModal(false)
        }
        className="rounded-xl border px-8 py-3 font-semibold"
      >
        Cancel
      </button>

      <button
        onClick={saveAddress}
        className="rounded-xl bg-[#315C43] px-8 py-3 font-semibold text-white hover:bg-[#264937]"
      >
        {editing
          ? "Update Address"
          : "Save Address"}
      </button>

    </div>

  </div>

</div>
)}

</section>
  );
};

export default Addresses;