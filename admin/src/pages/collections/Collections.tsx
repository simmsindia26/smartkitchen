import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Collection {
  _id: string;
  name: string;
  image?: string;
  featured: boolean;
  createdAt: string;
}

const initialForm = {
  name: "",
  image: "",
  featured: false,
};

const Collections = () => {
  const [collections, setCollections] =
    useState<Collection[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [open, setOpen] =
    useState(false);

  const [editing, setEditing] =
    useState<Collection | null>(null);

  const [form, setForm] =
    useState(initialForm);

  useEffect(() => {
    loadCollections();
  }, []);

  const loadCollections = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        "/collections"
      );

      setCollections(
        res.data.data || []
      );
    } catch {
      toast.error(
        "Unable to load collections."
      );
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);

    setForm(initialForm);

    setOpen(true);
  };

  const openEdit = (
    collection: Collection
  ) => {
    setEditing(collection);

    setForm({
      name: collection.name,
      image: collection.image || "",
      featured:
        collection.featured,
    });

    setOpen(true);
  };

  const save = async () => {
    if (!form.name.trim()) {
      return toast.error(
        "Collection name is required."
      );
    }

    try {
      if (editing) {
        await api.put(
          `/collections/${editing._id}`,
          form
        );

        toast.success(
          "Collection updated."
        );
      } else {
        await api.post(
          "/collections",
          form
        );

        toast.success(
          "Collection created."
        );
      }

      setOpen(false);

      loadCollections();
    } catch {
      toast.error(
        "Unable to save collection."
      );
    }
  };

  const remove = async (
    id: string
  ) => {
    if (
      !confirm(
        "Delete this collection?"
      )
    )
      return;

    try {
      await api.delete(
        `/collections/${id}`
      );

      toast.success(
        "Collection deleted."
      );

      loadCollections();
    } catch {
      toast.error(
        "Unable to delete collection."
      );
    }
  };

  const filtered =
    collections.filter((collection) =>
      collection.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Collections
          </h1>

          <p className="mt-2 text-slate-500">
            Manage product
            collections.
          </p>

        </div>

        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-white"
        >
          <Plus size={18} />
          Add Collection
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
            setSearch(
              e.target.value
            )
          }
          placeholder="Search Collection..."
          className="h-12 w-full rounded-xl border pl-11 pr-4"
        />

      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Image
              </th>

              <th className="p-4 text-left">
                Collection
              </th>

              <th className="p-4 text-center">
                Featured
              </th>

              <th className="p-4 text-center">
                Created
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filtered.map(
              (collection) => (

                <tr
                  key={
                    collection._id
                  }
                  className="border-t hover:bg-slate-50"
                >

                  <td className="p-4">

                    <img
                      src={
                        collection.image ||
                        "/placeholder.png"
                      }
                      alt={
                        collection.name
                      }
                      className="h-12 w-12 rounded-lg border object-cover"
                    />

                  </td>

                  <td className="p-4 font-semibold">

                    {
                      collection.name
                    }

                  </td>

                  <td className="p-4 text-center">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        collection.featured
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {collection.featured
                        ? "Featured"
                        : "No"}
                    </span>

                  </td>

                  <td className="p-4 text-center text-sm text-slate-500">

                    {new Date(
                      collection.createdAt
                    ).toLocaleDateString()}

                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() =>
                          openEdit(
                            collection
                          )
                        }
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <Pencil
                          size={18}
                        />
                      </button>

                      <button
                        onClick={() =>
                          remove(
                            collection._id
                          )
                        }
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                      >
                        <Trash2
                          size={18}
                        />
                      </button>

                    </div>

                  </td>

                </tr>

              )
            )}

            {!loading &&
              filtered.length ===
                0 && (

                <tr>

                  <td
                    colSpan={5}
                    className="p-10 text-center text-slate-500"
                  >
                    No Collections
                    Found
                  </td>

                </tr>

              )}

            {loading && (

              <tr>

                <td
                  colSpan={5}
                  className="p-10 text-center"
                >
                  Loading...
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {open && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

          <div className="w-full max-w-md rounded-2xl bg-white p-8">

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-2xl font-bold">

                {editing
                  ? "Edit Collection"
                  : "Add Collection"}

              </h2>

              <button
                onClick={() =>
                  setOpen(false)
                }
              >
                <X />
              </button>

            </div>

            <div className="space-y-5">

              <input
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                placeholder="Collection Name"
                className="h-12 w-full rounded-xl border px-4"
              />

              <input
                value={form.image}
                onChange={(e) =>
                  setForm({
                    ...form,
                    image:
                      e.target.value,
                  })
                }
                placeholder="Image URL"
                className="h-12 w-full rounded-xl border px-4"
              />

              <label className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={
                    form.featured
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      featured:
                        e.target
                          .checked,
                    })
                  }
                />

                Featured Collection

              </label>

              <button
                onClick={save}
                className="w-full rounded-xl bg-black py-3 font-medium text-white"
              >
                {editing
                  ? "Update Collection"
                  : "Create Collection"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Collections;