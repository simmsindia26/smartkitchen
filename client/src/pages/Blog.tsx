import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiUser,
  FiShare2,
  FiCheckCircle,
} from "react-icons/fi";
import api from "../services/api";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  content: string;
  banner: {
    url: string;
    public_id: string;
  };
  author: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  createdAt: string;
  readingTime?: number;
}

const Blog = () => {
  const { slug } = useParams();

  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  const fetchBlog = async () => {
    try {
      const res = await api.get(`/blogs/${slug}`);
      setBlog(res.data.data);
    } catch {
      // Optional error handling
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog?.title,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.6]">
        Loading Article Details...
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-md bg-[hsl(var(--paper))] p-12 paper-border shadow-paper">
          <h2 className="font-display text-3xl font-bold text-[hsl(var(--ink))]">
            Blog Not Found
          </h2>
          <p className="mt-2 font-mono text-xs text-[hsl(var(--ink))/0.6] uppercase tracking-wider">
            The article you are looking for does not exist or has been removed.
          </p>
          <Link
            to="/blogs"
            className="mt-6 inline-flex items-center gap-2 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider paper-border shadow-paper hover:bg-[hsl(var(--accent))] transition-all"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12 sm:py-16 text-[hsl(var(--ink))]">
      {/* Back Link */}
      <Link
        to="/blogs"
        className="mb-8 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--primary))] hover:text-[hsl(var(--accent))] transition-colors"
      >
        <FiArrowLeft className="w-4 h-4" />
        Back to Blogs
      </Link>

      {/* Hero Article Frame */}
      <article className="bg-[hsl(var(--paper))] paper-border shadow-paper overflow-hidden">
        {/* Banner Frame */}
        <div className="relative border-b border-[hsl(var(--ink))] bg-[hsl(var(--clay))]">
          <img
            src={
              blog.banner?.url ||
              "https://placehold.co/1200x600"
            }
            alt={blog.title}
            className="h-[350px] sm:h-[500px] w-full object-cover"
          />
        </div>

        {/* Header Content */}
        <div className="p-6 sm:p-12 border-b border-[hsl(var(--ink))/0.15]">
          {/* Metadata Row */}
          <div className="mb-6 flex flex-wrap items-center gap-6 font-mono text-xs text-[hsl(var(--ink))/0.7]">
            {blog.author && (
              <div className="flex items-center gap-2">
                <FiUser className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
                <span>
                  {blog.author.firstName} {blog.author.lastName}
                </span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <FiCalendar className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
              <span>
                {new Date(blog.createdAt).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <FiClock className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
              <span>
                {blog.readingTime
                  ? `${blog.readingTime} min read`
                  : "5 min read"}
              </span>
            </div>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[hsl(var(--ink))]">
            {blog.title}
          </h1>

          {blog.shortDescription && (
            <p className="mt-6 font-sans text-lg sm:text-xl leading-relaxed text-[hsl(var(--ink))/0.85] italic border-l-2 border-[hsl(var(--primary))] pl-4">
              {blog.shortDescription}
            </p>
          )}
        </div>

        {/* Article Body */}
        <div className="p-6 sm:p-12">
          <div
            className="prose prose-slate max-w-none font-sans text-base sm:text-lg leading-relaxed text-[hsl(var(--ink))/0.85] prose-headings:font-display prose-headings:text-[hsl(var(--ink))] prose-a:text-[hsl(var(--primary))] prose-blockquote:border-[hsl(var(--primary))] prose-blockquote:bg-[hsl(var(--clay))] prose-blockquote:p-4 prose-blockquote:paper-border"
            dangerouslySetInnerHTML={{
              __html: blog.content,
            }}
          />

          {/* Action Bar */}
          <div className="mt-12 pt-8 border-t border-[hsl(var(--ink))/0.15] flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 bg-[hsl(var(--clay))] text-[hsl(var(--ink))] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider paper-border shadow-paper hover:bg-[hsl(var(--paper))] transition-all active:translate-x-0.5 active:translate-y-0.5"
            >
              {copied ? (
                <>
                  <FiCheckCircle className="w-4 h-4 text-[hsl(var(--primary))]" />
                  Link Copied!
                </>
              ) : (
                <>
                  <FiShare2 className="w-4 h-4" />
                  Share Article
                </>
              )}
            </button>

            <Link
              to="/blogs"
              className="font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--primary))] hover:text-[hsl(var(--accent))]"
            >
              Browse More Articles →
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
};

export default Blog;