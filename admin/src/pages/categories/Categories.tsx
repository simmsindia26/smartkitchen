import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  featured: boolean;
  status: "ACTIVE" | "INACTIVE";
  productCount?: number;
}

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);

  const getCategories = async () => {
    try {
      setLoading(true);

      const res = await api.get("/categories", {
        params: {
          search: keyword,
        },
      });

      setCategories(res.data.data || []);
    } catch {
      toast.error("Unable to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  const deleteCategory = async (id: string) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      await api.delete(`/categories/${id}`);

      toast.success("Category deleted.");

      getCategories();
    } catch {
      toast.error("Unable to delete category.");
    }
  };

  return (
    <div>

      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Categories
          </h1>

          <p className="mt-2 text-slate-500">
            Manage all product categories.
          </p>

        </div>

        <Link
          to="/categories/add"
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-white"
        >
          <Plus size={18} />

          Add Category
        </Link>

      </div>

      <div className="mb-6 flex gap-4 rounded-3xl bg-white p-5 shadow-sm">

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            value={keyword}
            onChange={(e) =>
              setKeyword(e.target.value)
            }
            placeholder="Search Category..."
            className="h-12 w-full rounded-xl border pl-11 pr-4 outline-none"
          />

        </div>

        <button
          onClick={getCategories}
          className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 text-white"
        >
          <RefreshCw size={18} />

          Search
        </button>

      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="px-6 py-4 text-left">
                Image
              </th>

              <th className="text-left">
                Name
              </th>

              <th className="text-left">
                Slug
              </th>

              <th className="text-left">
                Products
              </th>

              <th className="text-left">
                Featured
              </th>

              <th className="text-left">
                Status
              </th>

              <th className="text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {loading ? (
              <tr>

                <td
                  colSpan={7}
                  className="py-20 text-center"
                >
                  Loading...
                </td>

              </tr>
            ) : categories.length === 0 ? (
              <tr>

                <td
                  colSpan={7}
                  className="py-20 text-center"
                >
                  No Categories Found
                </td>

              </tr>
            ) : (
              categories.map((category) => (
                <tr
                  key={category._id}
                  className="border-t"
                >

                  <td className="px-6 py-4">

                    <img
                      src={
                        category.image ||
                        "https://placehold.co/60x60"
                      }
                      className="h-14 w-14 rounded-xl object-cover"
                    />

                  </td>

                  <td className="font-semibold">
                    {category.name}
                  </td>

                  <td>{category.slug}</td>

                  <td>
                    {category.productCount || 0}
                  </td>

                  <td>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        category.featured
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {category.featured
                        ? "Yes"
                        : "No"}
                    </span>

                  </td>

                  <td>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        category.status ===
                        "ACTIVE"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {category.status}
                    </span>

                  </td>

                  <td>

                    <div className="flex justify-center gap-3">

                      <Link
                        to={`/categories/edit/${category._id}`}
                        className="rounded-lg bg-blue-100 p-2 text-blue-700"
                      >
                        <Pencil size={18} />
                      </Link>

                      <button
                        onClick={() =>
                          deleteCategory(
                            category._id
                          )
                        }
                        className="rounded-lg bg-red-100 p-2 text-red-700"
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
  );
};

export default Categories;