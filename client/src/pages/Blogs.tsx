import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCalendar,
  FiUser,
  FiSun,
  FiBookOpen,
} from "react-icons/fi";
import api from "../services/api";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  banner: {
    url: string;
    public_id: string;
  };
  shortDescription: string;
  content: string;
  author: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  createdAt: string;
  featured: boolean;
  status: string;
}

const Blogs = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await api.get("/blogs");
      setBlogs(res.data.data.blogs || res.data.data);
    } catch {
      // Optional error handling
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="min-h-[60vh] bg-[#FFFDF5] px-4 py-20">
        <div className="mx-auto max-w-7xl">
          {/* Header Skeleton */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto h-5 w-32 animate-pulse rounded-full bg-[#E8E7DC]" />
            <div className="mx-auto mt-5 h-12 w-64 animate-pulse rounded bg-[#E8E7DC]" />
            <div className="mx-auto mt-4 h-5 max-w-xl animate-pulse rounded bg-[#F5F8EA]" />
          </div>

          {/* Cards Skeleton */}
          <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-[#E8E7DC] bg-white"
              >
                <div className="h-56 animate-pulse bg-[#F5F8EA]" />

                <div className="space-y-4 p-6">
                  <div className="h-3 w-32 animate-pulse rounded bg-[#E8E7DC]" />
                  <div className="h-7 w-4/5 animate-pulse rounded bg-[#E8E7DC]" />
                  <div className="h-4 w-full animate-pulse rounded bg-[#F5F8EA]" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-[#F5F8EA]" />
                  <div className="h-11 w-full animate-pulse rounded-xl bg-[#F5F8EA]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#FFFDF5] px-4 py-12 text-[#294536] sm:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E4E2D5] bg-[#F5F8EA] px-4 py-1.5 text-xs font-semibold text-[#6C7E32]">
            <FiBookOpen className="h-3.5 w-3.5" />
            Wellness Journal
          </div>

          <h1
            className="text-4xl font-semibold tracking-tight text-[#294536] sm:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            The WellDigit Journal
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#737A70] sm:text-lg">
            Explore insights, stories, Ayurvedic wisdom, natural wellness
            practices, and thoughtful ideas to help you live a more balanced
            life.
          </p>

          {/* Decorative Divider */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-[#E4E2D5]" />
            <FiSun className="h-4 w-4 text-[#C6A548]" />
            <div className="h-px w-12 bg-[#E4E2D5]" />
          </div>
        </div>

        {/* Empty State */}
        {blogs.length === 0 ? (
          <div className="mx-auto mt-14 max-w-xl rounded-2xl border border-[#E4E2D5] bg-white p-12 text-center shadow-sm sm:p-16">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F5F8EA] text-[#6C7E32]">
              <FiBookOpen className="h-7 w-7" />
            </div>

            <h2
              className="mt-6 text-2xl font-semibold text-[#294536] sm:text-3xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              No Articles Yet
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#737A70]">
              We're preparing new stories and wellness insights for you. Check
              back soon for something new to explore.
            </p>

            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#294536] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#20382B]"
            >
              Explore WellDigit
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <>
            {/* Articles Header */}
            <div className="mb-7 mt-14 flex items-center justify-between border-b border-[#E8E7DC] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6C7E32]">
                  Latest From WellDigit
                </p>

                <h2
                  className="mt-1 text-2xl font-semibold text-[#294536]"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Stories & Insights
                </h2>
              </div>

              <span className="hidden rounded-full bg-[#F5F8EA] px-3 py-1.5 text-xs font-semibold text-[#6C7E32] sm:block">
                {blogs.length} {blogs.length === 1 ? "Article" : "Articles"}
              </span>
            </div>

            {/* Blog Grid */}
            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {blogs.map((blog) => (
                <article
                  key={blog._id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E2D5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A548]/60 hover:shadow-lg hover:shadow-[#294536]/5"
                >
                  {/* Banner */}
                  <Link
                    to={`/blogs/${blog.slug}`}
                    className="relative block overflow-hidden bg-[#F5F8EA]"
                  >
                    <img
                      src={
                        blog.banner?.url ||
                        "https://placehold.co/600x400"
                      }
                      alt={blog.title}
                      className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />

                    {/* Image Overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#294536]/25 via-transparent to-transparent" />

                    {/* Featured Badge */}
                    {blog.featured && (
                      <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#294536] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
                        <FiSun className="h-3 w-3 text-[#C6A548]" />
                        Featured
                      </span>
                    )}
                  </Link>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    {/* Meta */}
                    <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#E8E7DC] pb-4 text-xs text-[#858B7E]">
                      {blog.author && (
                        <div className="flex items-center gap-1.5">
                          <FiUser className="h-3.5 w-3.5 text-[#6C7E32]" />

                          <span>
                            {blog.author.firstName} {blog.author.lastName}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-1.5">
                        <FiCalendar className="h-3.5 w-3.5 text-[#6C7E32]" />

                        <span>
                          {new Date(blog.createdAt).toLocaleDateString(
                            undefined,
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <Link to={`/blogs/${blog.slug}`}>
                      <h2
                        className="line-clamp-2 text-2xl font-semibold leading-tight text-[#294536] transition-colors group-hover:text-[#6C7E32]"
                        style={{ fontFamily: "Playfair Display, serif" }}
                      >
                        {blog.title}
                      </h2>
                    </Link>

                    {/* Description */}
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#737A70]">
                      {blog.shortDescription}
                    </p>

                    {/* Read Link */}
                    <Link
                      to={`/blogs/${blog.slug}`}
                      className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-[#6C7E32] transition-all hover:gap-3 hover:text-[#294536]"
                    >
                      Read Article
                      <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {/* Bottom Wellness Message */}
        {blogs.length > 0 && (
          <div className="mt-14 rounded-2xl border border-[#E4E2D5] bg-[#F5F8EA] px-6 py-7 text-center">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#C6A548]">
              <FiSun className="h-5 w-5" />
            </div>

            <p className="mt-3 text-sm font-semibold text-[#294536]">
              Learn. Reflect. Live Well.
            </p>

            <p className="mx-auto mt-1 max-w-xl text-xs leading-relaxed text-[#858B7E]">
              Discover practical wellness insights and timeless wisdom from
              WellDigit to support a more balanced and mindful lifestyle.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blogs;
