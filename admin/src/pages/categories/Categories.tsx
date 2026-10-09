import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string | {
    url?: string;
  };
  featured: boolean;
  status: "ACTIVE" | "INACTIVE";
  productCount?: number;
}

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);

  /* ============================================================
     GET CATEGORIES
  ============================================================ */

  const getCategories = async () => {
    try {
      setLoading(true);

      const res = await api.get("/categories", {
        params: {
          search: keyword,
        },
      });

      setCategories(res.data?.data || []);
    } catch (error: any) {
      console.error("Get categories error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to load categories."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     INITIAL LOAD
  ============================================================ */

  useEffect(() => {
    getCategories();
  }, []);

  /* ============================================================
     DELETE CATEGORY
  ============================================================ */

  const deleteCategory = async (id: string) => {
    const confirmed = window.confirm(
      "Delete this category?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/categories/${id}`);

      toast.success(
        "Category deleted successfully."
      );

      getCategories();
    } catch (error: any) {
      console.error(
        "Delete category error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to delete category."
      );
    }
  };

  /* ============================================================
     IMAGE URL
  ============================================================ */

  const getImageUrl = (
    image: Category["image"]
  ) => {
    if (!image) {
      return "https://placehold.co/100x100";
    }

    if (typeof image === "string") {
      return image;
    }

    return (
      image.url ||
      "https://placehold.co/100x100"
    );
  };

  /* ============================================================
     PAGE
  ============================================================ */

  return (
    <div>

      {/* ========================================================
          HEADER
      ======================================================== */}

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
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white transition hover:bg-emerald-700"
        >
          <Plus size={18} />
          Add Category
        </Link>

      </div>

      {/* ========================================================
          SEARCH
      ======================================================== */}

      <div className="mb-6 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm lg:flex-row">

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
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getCategories();
              }
            }}
            placeholder="Search Category..."
            className="h-12 w-full rounded-xl border pl-11 pr-4 outline-none transition focus:border-emerald-500"
          />

        </div>

        <button
          onClick={getCategories}
          disabled={loading}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-white transition hover:bg-slate-800 disabled:opacity-50"
        >

          <RefreshCw
            size={18}
            className={
              loading
                ? "animate-spin"
                : ""
            }
          />

          Search

        </button>

      </div>

      {/* ========================================================
          TABLE
      ======================================================== */}

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[950px]">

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

              {/* LOADING */}

              {loading ? (

                <tr>

                  <td
                    colSpan={7}
                    className="py-20 text-center text-slate-500"
                  >

                    <div className="flex flex-col items-center justify-center gap-3">

                      <RefreshCw
                        size={28}
                        className="animate-spin"
                      />

                      <span>
                        Loading categories...
                      </span>

                    </div>

                  </td>

                </tr>

              ) : categories.length === 0 ? (

                /* EMPTY */

                <tr>

                  <td
                    colSpan={7}
                    className="py-20 text-center text-slate-500"
                  >

                    <p className="text-lg font-medium">
                      No Categories Found
                    </p>

                    {keyword && (
                      <p className="mt-1 text-sm">
                        Try another search term.
                      </p>
                    )}

                  </td>

                </tr>

              ) : (

                categories.map(
                  (category) => (

                    <tr
                      key={category._id}
                      className="border-t transition hover:bg-slate-50"
                    >

                      {/* IMAGE */}

                      <td className="px-6 py-4">

                        <img
                          src={getImageUrl(
                            category.image
                          )}
                          alt={category.name}
                          className="h-14 w-14 rounded-xl object-cover"
                        />

                      </td>

                      {/* NAME */}

                      <td className="px-4 py-4">

                        <p className="font-semibold text-slate-900">
                          {category.name}
                        </p>

                      </td>

                      {/* SLUG */}

                      <td className="px-4 py-4">

                        <code className="rounded-lg bg-slate-100 px-2 py-1 text-sm text-slate-600">
                          {category.slug}
                        </code>

                      </td>

                      {/* PRODUCTS */}

                      <td className="px-4 py-4">

                        <span className="font-medium">
                          {category.productCount ??
                            0}
                        </span>

                      </td>

                      {/* FEATURED */}

                      <td className="px-4 py-4">

                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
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

                      {/* STATUS */}

                      <td className="px-4 py-4">

                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            category.status ===
                            "ACTIVE"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {category.status}
                        </span>

                      </td>

                      {/* ACTIONS */}

                      <td className="px-6 py-4">

                        <div className="flex justify-center gap-2">

                          {/* VIEW */}

                          <Link
                            to={`/categories/${category._id}`}
                            title="View Category"
                            className="rounded-lg bg-slate-100 p-2 text-slate-700 transition hover:bg-slate-200"
                          >
                            <Eye size={18} />
                          </Link>

                          {/* EDIT */}

                          <Link
                            to={`/categories/edit/${category._id}`}
                            title="Edit Category"
                            className="rounded-lg bg-blue-100 p-2 text-blue-700 transition hover:bg-blue-200"
                          >
                            <Pencil size={18} />
                          </Link>

                          {/* DELETE */}

                          <button
                            type="button"
                            onClick={() =>
                              deleteCategory(
                                category._id
                              )
                            }
                            title="Delete Category"
                            className="rounded-lg bg-red-100 p-2 text-red-700 transition hover:bg-red-200"
                          >
                            <Trash2 size={18} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Categories;