import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Blog {
  _id: string;

  title: string;

  slug: string;

  banner: {
    url: string;
    public_id: string;
  };

  author: {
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
  const [blogs, setBlogs] = useState<Blog[]>([]);

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      const res = await api.get("/blogs", {
        params: {
          status: "PUBLISHED",
        },
      });

      console.log("BLOG RESPONSE", res.data);

      if (Array.isArray(res.data.data)) {
        setBlogs(res.data.data);
      } else {
        setBlogs(res.data.data?.blogs || []);
      }
    } catch (err: any) {
      console.log(err.response?.data);

      toast.error("Unable to load blogs.");
    }
  };

  const deleteBlog = async (id: string) => {
    if (
      !window.confirm(
        "Delete this blog?"
      )
    )
      return;

    try {
      await api.delete(`/blogs/${id}`);

      toast.success(
        "Blog deleted successfully."
      );

      loadBlogs();
    } catch (err: any) {
      console.log(err.response?.data);

      toast.error(
        "Unable to delete blog."
      );
    }
  };

  const filtered = blogs.filter((blog) =>
    blog.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>

      <div className="mb-8 flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Blogs
          </h1>

          <p className="mt-2 text-slate-500">
            Manage all blog posts.
          </p>

        </div>

        <Link
          to="/blogs/add"
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-white hover:bg-emerald-700"
        >
          <Plus size={18} />

          Add Blog

        </Link>

      </div>

      <div className="mb-6">

        <div className="relative">

          <Search
            size={18}
            className="absolute left-4 top-3.5 text-slate-400"
          />

          <input
            placeholder="Search blog..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="h-12 w-full rounded-xl border pl-11 pr-4"
          />

        </div>

      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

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
                        {filtered.map((blog) => (

              <tr
                key={blog._id}
                className="border-t hover:bg-slate-50 transition"
              >

                <td className="p-4">

                  <img
                    src={
                      blog.banner?.url ||
                      "https://placehold.co/80x80?text=Blog"
                    }
                    alt={blog.title}
                    className="h-16 w-16 rounded-xl object-cover"
                  />

                </td>

                <td className="p-4">

                  <div className="space-y-1">

                    <h4 className="font-semibold text-slate-800">
                      {blog.title}
                    </h4>

                    <p className="text-sm text-slate-500">
                      {blog.category?.name ||
                        "Uncategorized"}
                    </p>

                    {blog.featured && (

                      <span className="inline-flex rounded-full bg-yellow-100 px-2 py-1 text-xs font-semibold text-yellow-700">
                        Featured
                      </span>

                    )}

                  </div>

                </td>

                <td className="p-4">

                  <div className="font-medium">
                    {blog.author
                      ? `${blog.author.firstName} ${blog.author.lastName}`
                      : "-"}
                  </div>

                </td>

                <td className="p-4">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      blog.status === "PUBLISHED"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {blog.status}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex items-center justify-center gap-4">

                    <Link
                      to={`/blogs/${blog.slug}`}
                      className="transition hover:text-emerald-600"
                    >
                      <Eye size={18} />
                    </Link>

                    <Link
                      to={`/blogs/edit/${blog._id}`}
                      className="transition hover:text-blue-600"
                    >
                      <Pencil size={18} />
                    </Link>

                    <button
                      onClick={() =>
                        deleteBlog(blog._id)
                      }
                      className="transition hover:text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

            {!filtered.length && (

              <tr>

                <td
                  colSpan={5}
                  className="p-16 text-center text-slate-500"
                >
                  No Blogs Found
                </td>

              </tr>

            )}

          </tbody>
                  </table>

      </div>

    </div>
  );
};

export default Blogs;