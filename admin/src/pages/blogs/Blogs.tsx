import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Blog {
  _id: string;

  title: string;

  slug: string;

  banner?: {
    url?: string;
    public_id?: string;
  };

  author?: {
    firstName: string;
    lastName: string;
  };

  category?: {
    _id: string;
    name: string;
    slug: string;
  };

  featured: boolean;

  status: "DRAFT" | "PUBLISHED";

  createdAt: string;
}

const Blogs = () => {
  const [blogs, setBlogs] =
    useState<Blog[]>([]);

  const [search, setSearch] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  /* ============================================================
     LOAD BLOGS
  ============================================================ */

  const loadBlogs = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        "/blogs",
        {
          params: {
            status: "PUBLISHED",
          },
        }
      );

      console.log(
        "BLOG RESPONSE:",
        res.data
      );

      const data =
        res.data?.data;

      if (Array.isArray(data)) {
        setBlogs(data);
      } else if (
        Array.isArray(data?.blogs)
      ) {
        setBlogs(data.blogs);
      } else if (
        Array.isArray(
          res.data?.blogs
        )
      ) {
        setBlogs(
          res.data.blogs
        );
      } else {
        setBlogs([]);
      }

    } catch (err: any) {
      console.error(
        "Load blogs error:",
        err
      );

      setBlogs([]);

      toast.error(
        err.response?.data?.message ||
          "Unable to load blogs."
      );

    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     INITIAL LOAD
  ============================================================ */

  useEffect(() => {
    loadBlogs();
  }, []);

  /* ============================================================
     DELETE BLOG — SLUG
  ============================================================ */

  const deleteBlog = async (
    slug: string
  ) => {
    if (
      !window.confirm(
        "Delete this blog?"
      )
    ) {
      return;
    }

    try {
      await api.delete(
        `/blogs/${slug}`
      );

      toast.success(
        "Blog deleted successfully."
      );

      loadBlogs();

    } catch (err: any) {
      console.error(
        "Delete blog error:",
        err
      );

      toast.error(
        err.response?.data?.message ||
          "Unable to delete blog."
      );
    }
  };

  /* ============================================================
     SEARCH
  ============================================================ */

  const filtered =
    Array.isArray(blogs)
      ? blogs.filter(
          (blog) => {
            const keyword =
              search
                .toLowerCase()
                .trim();

            if (!keyword) {
              return true;
            }

            return (
              blog.title
                ?.toLowerCase()
                .includes(keyword) ||
              blog.slug
                ?.toLowerCase()
                .includes(keyword) ||
              blog.category?.name
                ?.toLowerCase()
                .includes(keyword)
            );
          }
        )
      : [];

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

          <h1 className="text-4xl font-bold text-slate-900">
            Blogs
          </h1>

          <p className="mt-2 text-slate-500">
            Manage all blog posts.
          </p>

        </div>

        <Link
          to="/blogs/add"
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white transition hover:bg-emerald-700"
        >

          <Plus size={18} />

          Add Blog

        </Link>

      </div>

      {/* ========================================================
          SEARCH
      ======================================================== */}

      <div className="mb-6 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm lg:flex-row">

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-3.5 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search blog..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="h-12 w-full rounded-xl border border-slate-200 pl-11 pr-4 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />

        </div>

        <button
          type="button"
          onClick={loadBlogs}
          disabled={loading}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 font-medium text-white transition hover:bg-slate-800 disabled:opacity-50"
        >

          <RefreshCw
            size={18}
            className={
              loading
                ? "animate-spin"
                : ""
            }
          />

          Refresh

        </button>

      </div>

      {/* ========================================================
          TABLE
      ======================================================== */}

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            <thead className="bg-slate-100">

              <tr>

                <th className="p-4 text-left">
                  Banner
                </th>

                <th className="p-4 text-left">
                  Blog
                </th>

                <th className="p-4 text-left">
                  Author
                </th>

                <th className="p-4 text-left">
                  Status
                </th>

                <th className="p-4 text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {/* ==================================================
                  LOADING
              ================================================== */}

              {loading && (

                <tr>

                  <td
                    colSpan={5}
                    className="p-16 text-center"
                  >

                    <div className="flex flex-col items-center justify-center gap-3 text-slate-500">

                      <RefreshCw
                        size={28}
                        className="animate-spin"
                      />

                      Loading blogs...

                    </div>

                  </td>

                </tr>

              )}

              {/* ==================================================
                  EMPTY
              ================================================== */}

              {!loading &&
                filtered.length === 0 && (

                  <tr>

                    <td
                      colSpan={5}
                      className="p-16 text-center"
                    >

                      <p className="font-medium text-slate-700">
                        No Blogs Found
                      </p>

                      <p className="mt-1 text-sm text-slate-400">
                        Try another search.
                      </p>

                    </td>

                  </tr>

                )}

              {/* ==================================================
                  BLOGS
              ================================================== */}

              {!loading &&
                filtered.map(
                  (blog) => (

                    <tr
                      key={
                        blog._id
                      }
                      className="border-t border-slate-100 transition hover:bg-slate-50"
                    >

                      {/* BANNER */}

                      <td className="p-4">

                        <img
                          src={
                            blog.banner
                              ?.url ||
                            "https://placehold.co/80x80?text=Blog"
                          }
                          alt={
                            blog.title
                          }
                          className="h-16 w-16 rounded-xl object-cover"
                        />

                      </td>

                      {/* BLOG */}

                      <td className="p-4">

                        <div className="space-y-1">

                          <h4 className="font-semibold text-slate-800">
                            {
                              blog.title
                            }
                          </h4>

                          <p className="text-sm text-slate-500">
                            /
                            {
                              blog.slug
                            }
                          </p>

                          <p className="text-sm text-slate-500">
                            {
                              blog
                                .category
                                ?.name ||
                              "Uncategorized"
                            }
                          </p>

                          {blog.featured && (

                            <span className="inline-flex rounded-full bg-yellow-100 px-2 py-1 text-xs font-semibold text-yellow-700">
                              Featured
                            </span>

                          )}

                        </div>

                      </td>

                      {/* AUTHOR */}

                      <td className="p-4">

                        <div className="font-medium">

                          {blog.author
                            ? `${blog.author.firstName} ${blog.author.lastName}`
                            : "-"}

                        </div>

                      </td>

                      {/* STATUS */}

                      <td className="p-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            blog.status ===
                            "PUBLISHED"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >

                          {
                            blog.status
                          }

                        </span>

                      </td>

                      {/* ACTIONS */}

                      <td className="p-4">

                        <div className="flex items-center justify-center gap-4">

                          {/* VIEW — SLUG */}

                          <Link
                            to={`/blogs/${blog.slug}`}
                            title="View Blog"
                            className="transition hover:text-emerald-600"
                          >

                            <Eye
                              size={18}
                            />

                          </Link>

                          {/* EDIT — SLUG */}

                          <Link
                            to={`/blogs/edit/${blog.slug}`}
                            title="Edit Blog"
                            className="transition hover:text-blue-600"
                          >

                            <Pencil
                              size={18}
                            />

                          </Link>

                          {/* DELETE — SLUG */}

                          <button
                            type="button"
                            onClick={() =>
                              deleteBlog(
                                blog.slug
                              )
                            }
                            title="Delete Blog"
                            className="transition hover:text-red-600"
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

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Blogs;