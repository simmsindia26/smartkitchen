import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiUser,
  FiShare2,
  FiCheckCircle,
  FiSun,
  FiBookOpen,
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
      navigator
        .share({
          title: blog?.title,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2500);
    }
  };

  /* ---------------- Loading ---------------- */

  if (loading) {
    return (
      <section className="min-h-[70vh] bg-[#0C0D0E] px-4 py-20">
        <div className="mx-auto max-w-6xl animate-pulse">
          <div className="mb-8 h-5 w-32 rounded bg-[#292929]" />

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717]">
            <div className="h-[320px] bg-[#E59819]/10 text-[#E59819] sm:h-[480px]" />

            <div className="space-y-6 p-6 sm:p-12">
              <div className="h-4 w-72 rounded bg-[#292929]" />
              <div className="h-12 w-4/5 rounded bg-[#292929]" />
              <div className="h-5 w-full rounded bg-[#E59819]/10 text-[#E59819]" />
              <div className="h-5 w-5/6 rounded bg-[#E59819]/10 text-[#E59819]" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- Not Found ---------------- */

  if (!blog) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[#0C0D0E] px-4 py-20">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#171717] p-10 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E59819]/10 text-[#E59819] text-[#E59819]">
            <FiBookOpen className="h-7 w-7" />
          </div>

          <h2
            className="mt-6 text-3xl font-semibold text-white"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Article Not Found
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-gray-400">
            The article you're looking for doesn't exist or may have been
            removed.
          </p>

          <Link
            to="/blogs"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#E59819] text-black px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#C77D0E]"
          >
            <FiArrowLeft className="h-4 w-4" />
            Back to Journal
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#0C0D0E] px-4 py-10 text-white sm:py-14">
      <div className="mx-auto max-w-6xl">
        {/* Back Link */}
        <Link
          to="/blogs"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#E59819] transition-colors hover:text-white"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to Journal
        </Link>

        {/* Article */}
        <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717] shadow-sm">
          {/* Hero Image */}
          <div className="relative overflow-hidden bg-[#E59819]/10 text-[#E59819]">
            <img
              src={
                blog.banner?.url ||
                "https://placehold.co/1200x600"
              }
              alt={blog.title}
              className="h-[320px] w-full object-cover sm:h-[450px] lg:h-[540px]"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Culinary Badge */}
            <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#202020] px-4 py-2 text-xs font-semibold text-white shadow-sm">
              <FiSun className="h-3.5 w-3.5 text-[#E59819]" />
              Smart Kitchen Journal
            </div>
          </div>

          {/* Article Header */}
          <header className="border-b border-white/10 p-6 sm:p-10 lg:p-12">
            {/* Metadata */}
            <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-gray-400">
              {blog.author && (
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E59819]/10 text-[#E59819] text-[#E59819]">
                    <FiUser className="h-3.5 w-3.5" />
                  </div>

                  <span className="font-medium text-white">
                    {blog.author.firstName} {blog.author.lastName}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2">
                <FiCalendar className="h-3.5 w-3.5 text-[#E59819]" />

                <span>
                  {new Date(blog.createdAt).toLocaleDateString(undefined, {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <FiClock className="h-3.5 w-3.5 text-[#E59819]" />

                <span>
                  {blog.readingTime
                    ? `${blog.readingTime} min read`
                    : "5 min read"}
                </span>
              </div>
            </div>

            {/* Title */}
            <h1
              className="max-w-5xl text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {blog.title}
            </h1>

            {/* Accent */}
            <div className="mt-6 h-1 w-14 rounded-full bg-[#C6A548]" />

            {/* Short Description */}
            {blog.shortDescription && (
              <div className="mt-7 rounded-xl border-l-4 border-[#C6A548] bg-[#E59819]/10 text-[#E59819] px-5 py-4">
                <p className="text-base italic leading-relaxed text-gray-300 sm:text-lg">
                  {blog.shortDescription}
                </p>
              </div>
            )}
          </header>

          {/* Article Body */}
          <div className="p-6 sm:p-10 lg:p-12">
            <div className="mx-auto max-w-4xl">
              <div
                className="
                  prose prose-invert max-w-none
                  text-base leading-[1.85] text-gray-300
                  sm:text-lg

                  prose-headings:font-semibold
                  prose-headings:text-white
                  prose-headings:[font-family:'Playfair_Display',serif]

                  prose-h2:mt-10
                  prose-h2:text-3xl

                  prose-h3:mt-8
                  prose-h3:text-2xl

                  prose-strong:text-white

                  prose-a:text-[#E59819]
                  prose-a:no-underline
                  hover:prose-a:underline

                  prose-li:marker:text-[#E59819]

                  prose-blockquote:border-[#C6A548]
                  prose-blockquote:bg-[#E59819]/10 text-[#E59819]
                  prose-blockquote:rounded-r-xl
                  prose-blockquote:px-5
                  prose-blockquote:py-3
                  prose-blockquote:text-white
                "
                dangerouslySetInnerHTML={{
                  __html: blog.content,
                }}
              />

              {/* Article Actions */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E59819] text-black px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#C77D0E]"
                >
                  {copied ? (
                    <>
                      <FiCheckCircle className="h-4 w-4 text-[#D8C77A]" />
                      Link Copied!
                    </>
                  ) : (
                    <>
                      <FiShare2 className="h-4 w-4" />
                      Share Article
                    </>
                  )}
                </button>

                <Link
                  to="/blogs"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#E59819] transition-all hover:gap-3 hover:text-white"
                >
                  Browse More Articles
                  <FiArrowLeft className="h-4 w-4 rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Bottom Wellness Message */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#E59819]/10 text-[#E59819] px-6 py-7 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] text-[#E59819]">
            <FiSun className="h-5 w-5" />
          </div>

          <p className="mt-3 text-sm font-semibold text-white">
            Cook. Create. Savor.
          </p>

          <p className="mx-auto mt-1 max-w-2xl text-xs leading-relaxed text-gray-400">
            Continue exploring the Smart Kitchen Journal for innovative cooking
            techniques, appliance tips, and smart ways to make delicious cooking a
            part of everyday life.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Blog;
