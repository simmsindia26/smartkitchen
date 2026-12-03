import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  X,
  Upload,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Brand {
  _id: string;
  name: string;
  slug?: string;
  description?: string;
  logo?: string;
  image?: {
    url?: string;
    public_id?: string;
  };
  featured: boolean;
  isActive?: boolean;
  productCount?: number;
  createdAt: string;
}

const initialForm = {
  name: "",
  description: "",
  logo: "",
  featured: false,
  isActive: true,
};

const Brands = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Brand | null>(null);
  const [form, setForm] = useState(initialForm);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [removeExistingImage, setRemoveExistingImage] = useState(false);

  useEffect(() => {
    loadBrands();
  }, []);

  const loadBrands = async () => {
    try {
      setLoading(true);
      const res = await api.get("/brands");
      setBrands(res.data?.data || []);
    } catch {
      toast.error("Unable to load brands.");
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setForm(initialForm);
    setImageFile(null);
    setPreview("");
    setRemoveExistingImage(false);
    setOpen(true);
  };

  const openEdit = (brand: Brand) => {
    setEditing(brand);
    const existingImage = brand.image?.url || brand.logo || "";
    setForm({
      name: brand.name,
      description: brand.description || "",
      logo: brand.logo || "",
      featured: Boolean(brand.featured),
      isActive: brand.isActive !== false,
    });
    setImageFile(null);
    setPreview(existingImage);
    setRemoveExistingImage(false);
    setOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    const file = e.target.files[0];
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
    setRemoveExistingImage(false);
  };

  const clearImage = () => {
    setImageFile(null);
    setPreview("");
    setForm((prev) => ({ ...prev, logo: "" }));
    setRemoveExistingImage(true);
  };

  const save = async () => {
    if (!form.name.trim()) {
      toast.error("Brand name is required.");
      return;
    }

    try {
      setSaving(true);
      const formData = new FormData();
      formData.append("name", form.name.trim());
      formData.append("description", form.description || "");
      formData.append("featured", String(form.featured));
      formData.append("isActive", String(form.isActive));

      if (imageFile) {
        formData.append("image", imageFile);
      } else if (removeExistingImage) {
        formData.append("removeImage", "true");
      } else if (form.logo.trim()) {
        formData.append("logo", form.logo.trim());
      }

      if (editing) {
        await api.put(`/brands/${editing._id}`, formData);
        toast.success("Brand updated successfully.");
      } else {
        await api.post("/brands", formData);
        toast.success("Brand created successfully.");
      }

      setOpen(false);
      loadBrands();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Unable to save brand."
      );
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this brand?")) return;

    try {
      await api.delete(`/brands/${id}`);
      toast.success("Brand deleted.");
      loadBrands();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Unable to delete brand."
      );
    }
  };

  const getBrandImage = (brand: Brand) =>
    brand.image?.url || brand.logo || "https://placehold.co/100x100";

  const filtered = brands.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold">Brands</h1>
          <p className="mt-2 text-slate-500">
            Manage all product brands.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white transition hover:bg-emerald-700"
        >
          <Plus size={18} />
          Add Brand
        </button>
      </div>

      <div className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm lg:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-3.5 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Brand..."
            className="h-12 w-full rounded-xl border pl-11 pr-4 outline-none transition focus:border-emerald-500"
          />
        </div>

        <button
          onClick={loadBrands}
          disabled={loading}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-white transition hover:bg-slate-800 disabled:opacity-50"
        >
          <RefreshCw
            size={18}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px]">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Image
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold">
                  Name
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold">
                  Slug
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold">
                  Products
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold">
                  Featured
                </th>
                <th className="px-4 py-4 text-left text-sm font-semibold">
                  Status
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-20 text-center text-slate-500"
                  >
                    <div className="flex flex-col items-center justify-center gap-3">
                      <RefreshCw size={28} className="animate-spin" />
                      <span>Loading brands...</span>
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-20 text-center text-slate-500"
                  >
                    <p className="text-lg font-medium">No Brands Found</p>
                  </td>
                </tr>
              ) : (
                filtered.map((brand) => (
                  <tr key={brand._id} className="border-t hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <img
                        src={getBrandImage(brand)}
                        alt={brand.name}
                        className="h-12 w-12 rounded-xl border object-cover"
                      />
                    </td>

                    <td className="px-4 py-4 font-semibold">{brand.name}</td>

                    <td className="px-4 py-4">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-mono text-slate-600">
                        {brand.slug || "-"}
                      </span>
                    </td>

                    <td className="px-4 py-4">{brand.productCount ?? 0}</td>

                    <td className="px-4 py-4">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium">
                        {brand.featured ? "Yes" : "No"}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          brand.isActive !== false
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {brand.isActive !== false ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openEdit(brand)}
                          className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                          title="Edit Brand"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => remove(brand._id)}
                          className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                          title="Delete Brand"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-8 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                {editing ? "Edit Brand" : "Add Brand"}
              </h2>

              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Brand Name <span className="text-red-500">*</span>
                </label>
                <input
                  className="h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
                  placeholder="Enter brand name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  rows={3}
                  className="w-full rounded-xl border p-4 outline-none focus:border-emerald-500"
                  placeholder="Optional brand description"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Brand Image / Logo
                </label>

                {!preview ? (
                  <label className="flex h-40 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 transition hover:border-emerald-500">
                    <Upload size={32} className="text-slate-400" />
                    <p className="mt-2 text-sm text-slate-500">
                      Click to upload brand image
                    </p>
                    <input
                      hidden
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </label>
                ) : (
                  <div className="relative w-fit">
                    <img
                      src={preview}
                      alt="Brand preview"
                      className="h-36 w-36 rounded-2xl border object-cover"
                    />
                    <button
                      type="button"
                      onClick={clearImage}
                      className="absolute right-2 top-2 rounded-full bg-red-500 p-1.5 text-white"
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}

                <input
                  className="mt-3 h-11 w-full rounded-xl border px-4 text-sm outline-none focus:border-emerald-500"
                  placeholder="Or paste Logo URL"
                  value={form.logo}
                  onChange={(e) => {
                    setForm({ ...form, logo: e.target.value });
                    if (!imageFile) {
                      setPreview(e.target.value);
                      setRemoveExistingImage(false);
                    }
                  }}
                />
              </div>

              <div className="flex items-center gap-6">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                  />
                  Featured Brand
                </label>

                <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) =>
                      setForm({ ...form, isActive: e.target.checked })
                    }
                  />
                  Active
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border px-6 py-3 font-medium"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={saving}
                  onClick={save}
                  className="rounded-xl bg-emerald-600 px-6 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Brand"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Brands;
