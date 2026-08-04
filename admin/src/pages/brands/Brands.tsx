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

interface Brand {
  _id: string;
  name: string;
  logo?: string;
  featured: boolean;
  createdAt: string;
}

const initialForm = {
  name: "",
  logo: "",
  featured: false,
};

const Brands = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);

  const [editing, setEditing] =
    useState<Brand | null>(null);

  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    loadBrands();
  }, []);

  const loadBrands = async () => {
    try {
      setLoading(true);

      const res = await api.get("/brands");

      setBrands(res.data.data || []);
    } catch {
      toast.error("Unable to load brands.");
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setForm(initialForm);
    setOpen(true);
  };

  const openEdit = (brand: Brand) => {
    setEditing(brand);

    setForm({
      name: brand.name,
      logo: brand.logo || "",
      featured: brand.featured,
    });

    setOpen(true);
  };

  const save = async () => {
    try {
      if (editing) {
        await api.put(`/brands/${editing._id}`, form);
        toast.success("Brand updated.");
      } else {
        await api.post("/brands", form);
        toast.success("Brand created.");
      }

      setOpen(false);

      loadBrands();
    } catch {
      toast.error("Unable to save brand.");
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this brand?")) return;

    try {
      await api.delete(`/brands/${id}`);

      toast.success("Brand deleted.");

      loadBrands();
    } catch {
      toast.error("Unable to delete.");
    }
  };

  const filtered = brands.filter((b) =>
    b.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            Brands
          </h1>

          <p className="text-slate-500 mt-2">
            Manage product brands.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="bg-black text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >
          <Plus size={18} />
          Add Brand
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
          placeholder="Search Brand..."
          className="w-full h-12 border rounded-xl pl-11"
        />
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">
                Logo
              </th>
              <th className="p-4 text-left">
                Name
              </th>
              <th className="p-4 text-center">
                Featured
              </th>
              <th className="p-4 text-center">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((brand) => (
              <tr
                key={brand._id}
                className="border-t"
              >
                <td className="p-4">
                  <img
                    src={
                      brand.logo ||
                      "/placeholder.png"
                    }
                    className="h-12 w-12 rounded-lg object-cover border"
                  />
                </td>

                <td className="p-4 font-semibold">
                  {brand.name}
                </td>

                <td className="p-4 text-center">
                  {brand.featured
                    ? "Yes"
                    : "No"}
                </td>

                <td className="p-4">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() =>
                        openEdit(brand)
                      }
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() =>
                        remove(brand._id)
                      }
                    >
                      <Trash2
                        size={18}
                        className="text-red-600"
                      />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {!loading &&
              filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="p-10 text-center"
                  >
                    No Brands Found
                  </td>
                </tr>
              )}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl w-[450px] p-8">
            <div className="flex justify-between mb-6">
              <h2 className="text-2xl font-bold">
                {editing
                  ? "Edit Brand"
                  : "Add Brand"}
              </h2>

              <button
                onClick={() => setOpen(false)}
              >
                <X />
              </button>
            </div>

            <div className="space-y-5">
              <input
                className="w-full border rounded-xl h-12 px-4"
                placeholder="Brand Name"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
              />

              <input
                className="w-full border rounded-xl h-12 px-4"
                placeholder="Logo URL"
                value={form.logo}
                onChange={(e) =>
                  setForm({
                    ...form,
                    logo: e.target.value,
                  })
                }
              />

              <label className="flex gap-3">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      featured:
                        e.target.checked,
                    })
                  }
                />

                Featured Brand
              </label>

              <button
                onClick={save}
                className="w-full bg-black text-white rounded-xl py-3"
              >
                Save Brand
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Brands;