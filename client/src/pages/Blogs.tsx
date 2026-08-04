import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCalendar, FiUser } from "react-icons/fi";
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
      <div className="container mx-auto px-4 py-20 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.6]">
        Loading Articles...
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12 sm:py-16 text-[hsl(var(--ink))]">
      {/* Header Section */}
      <div className="mb-12 border-b border-[hsl(var(--ink))/0.15] pb-6">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--primary))]">
          Latest Articles
        </p>

        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[hsl(var(--ink))]">
          Our Blog
        </h1>
      </div>

      {blogs.length === 0 ? (
        <div className="p-12 sm:p-20 bg-[hsl(var(--paper))] paper-border shadow-paper text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[hsl(var(--ink))]">
            No Blogs Found
          </h2>
          <p className="mt-2 font-mono text-xs text-[hsl(var(--ink))/0.6] uppercase tracking-wider">
            Check back later for new stories and articles.
          </p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {blogs.map((blog) => (
            <article
              key={blog._id}
              className="flex flex-col justify-between bg-[hsl(var(--paper))] paper-border shadow-paper overflow-hidden transition-transform duration-200 hover:-translate-y-1"
            >
              <div>
                {/* Banner Image Frame */}
                <Link
                  to={`/blogs/${blog.slug}`}
                  className="block relative border-b border-[hsl(var(--ink))] bg-[hsl(var(--clay))] overflow-hidden"
                >
                  <img
                    src={
                      blog.banner?.url ||
                      "https://placehold.co/600x400"
                    }
                    alt={blog.title}
                    className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  {blog.featured && (
                    <span className="absolute top-3 right-3 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 paper-border">
                      Featured
                    </span>
                  )}
                </Link>

                {/* Content Details */}
                <div className="p-6">
                  {/* Meta Information */}
                  <div className="mb-4 flex flex-wrap gap-4 border-b border-[hsl(var(--ink))/0.1] pb-3 font-mono text-xs text-[hsl(var(--ink))/0.6]">
                    {blog.author && (
                      <div className="flex items-center gap-1.5">
                        <FiUser className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
                        <span>
                          {blog.author.firstName} {blog.author.lastName}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-1.5">
                      <FiCalendar className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
                      <span>
                        {new Date(blog.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <Link to={`/blogs/${blog.slug}`}>
                    <h2 className="font-display text-2xl font-bold leading-tight text-[hsl(var(--ink))] hover:text-[hsl(var(--primary))] transition-colors">
                      {blog.title}
                    </h2>
                  </Link>

                  {/* Short Description */}
                  <p className="mt-3 line-clamp-3 font-sans text-sm leading-relaxed text-[hsl(var(--ink))/0.8]">
                    {blog.shortDescription}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Link
                  to={`/blogs/${blog.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider paper-border shadow-paper hover:bg-[hsl(var(--accent))] transition-all active:translate-x-0.5 active:translate-y-0.5"
                >
                  Read More
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Blogs;