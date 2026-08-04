import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  User,
  Calendar,
  Tag,
  Star,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  author: string;
  category: {
    _id: string;
    name: string;
  };
  coverImage: string;
  shortDescription: string;
  description: string;
  featured: boolean;
  status: string;
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
}

const BlogDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [blog, setBlog] =
    useState<Blog | null>(null);

  useEffect(() => {
    loadBlog();
  }, []);

  const loadBlog = async () => {
    try {
      const res = await api.get(`/blogs/${id}`);

      setBlog(res.data.data);
    } catch {
      toast.error("Unable to load blog.");

      navigate("/blogs");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"/>

      </div>
    );
  }

  if (!blog) return null;
    return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">

          <button
            onClick={() => navigate("/blogs")}
            className="rounded-xl border p-3 hover:bg-slate-100"
          >
            <ArrowLeft size={20} />
          </button>

          <div>

            <h1 className="text-4xl font-bold">
              {blog.title}
            </h1>

            <p className="mt-2 text-slate-500">
              Blog Details
            </p>

          </div>

        </div>

        <button
          onClick={() =>
            navigate(`/blogs/edit/${blog._id}`)
          }
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
        >
          <Pencil size={18} />
          Edit Blog
        </button>

      </div>

      {/* Cover */}

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        {blog.coverImage && (

          <img
            src={blog.coverImage}
            className="h-96 w-full object-cover"
          />

        )}

      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {/* Left */}

        <div className="space-y-8 lg:col-span-2">

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-2xl font-semibold">
              Blog Information
            </h2>

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <p className="mb-2 text-sm text-slate-500">
                  Blog Title
                </p>

                <h4 className="text-lg font-semibold">
                  {blog.title}
                </h4>

              </div>

              <div>

                <p className="mb-2 text-sm text-slate-500">
                  Slug
                </p>

                <h4>{blog.slug}</h4>

              </div>

              <div>

                <p className="mb-2 text-sm text-slate-500">
                  Author
                </p>

                <h4 className="flex items-center gap-2">

                  <User size={18} />

                  {blog.author}

                </h4>

              </div>

              <div>

                <p className="mb-2 text-sm text-slate-500">
                  Category
                </p>

                <h4 className="flex items-center gap-2">

                  <Tag size={18} />

                  {blog.category?.name}

                </h4>

              </div>

              <div>

                <p className="mb-2 text-sm text-slate-500">
                  Published
                </p>

                <h4 className="flex items-center gap-2">

                  <Calendar size={18} />

                  {new Date(
                    blog.createdAt
                  ).toLocaleDateString()}

                </h4>

              </div>

            </div>

          </div>

          {/* Description */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-5 text-2xl font-semibold">
              Short Description
            </h2>

            <p className="leading-8 text-slate-600">
              {blog.shortDescription}
            </p>

            <hr className="my-8" />

            <h2 className="mb-5 text-2xl font-semibold">
              Full Content
            </h2>

            <div
              className="prose max-w-none"
              dangerouslySetInnerHTML={{
                __html: blog.description,
              }}
            />

          </div>

        </div>

        {/* Right */}

        <div className="space-y-8">
                      {/* Status */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-xl font-semibold">
              Blog Status
            </h2>

            <div className="space-y-5">

              <div className="flex items-center justify-between">

                <span className="text-slate-500">
                  Status
                </span>

                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    blog.status === "ACTIVE"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {blog.status}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span className="flex items-center gap-2 text-slate-500">

                  <Star size={18} />

                  Featured

                </span>

                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    blog.featured
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {blog.featured ? "YES" : "NO"}
                </span>

              </div>

            </div>

          </div>

          {/* SEO */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-xl font-semibold">
              SEO Information
            </h2>

            <div className="space-y-6">

              <div>

                <p className="mb-2 text-sm text-slate-500">
                  SEO Title
                </p>

                <p className="font-medium">
                  {blog.seoTitle || "-"}
                </p>

              </div>

              <div>

                <p className="mb-2 text-sm text-slate-500">
                  SEO Description
                </p>

                <p className="leading-7 text-slate-600">
                  {blog.seoDescription || "-"}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default BlogDetails;