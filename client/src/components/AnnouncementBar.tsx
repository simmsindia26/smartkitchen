
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import api from "../services/api";

interface Announcement {
  _id: string;
  message: string;
  href?: string;
  icon?: string;
}

const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    _id: "ann-1",
    message: "Exclusive Discounts on Prepaid Orders",
    icon: "✦",
  },
  {
    _id: "ann-2",
    message: "Use Coupon code at Chek Out",
    icon: "✦",
  },
  {
    _id: "ann-3",
    message: "All India Free Home Delivery on or Above Rs 999/-",
    icon: "✦",
  },
];

export default function AnnouncementBar() {
  const [announcements, setAnnouncements] =
    useState<Announcement[]>(DEFAULT_ANNOUNCEMENTS);

  useEffect(() => {
    let active = true;

    api
      .get("/announcements/active")
      .then((res) => {
        if (
          active &&
          Array.isArray(res.data?.data) &&
          res.data.data.length > 0
        ) {
          setAnnouncements(res.data.data);
        }
      })
      .catch((error) => {
        console.warn("Using default announcements:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  // Duplicate items for seamless ticker animation
  const items = [
    ...announcements,
    ...announcements,
    ...announcements,
    ...announcements,
  ];

  return (
    <div className="relative flex h-9 w-full select-none items-center overflow-hidden border-b border-white/15 bg-[#1E352B]/55 text-[#E6B65C] shadow-[0_4px_20px_rgba(0,0,0,0.12)] backdrop-blur-xl">

      {/* Glass highlight */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/[0.08] via-white/[0.02] to-white/[0.08]" />

      {/* Subtle top highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      {/* Announcement ticker */}
      <div className="announcement-track relative z-10 flex h-full w-max items-center">

        {items.map((item, index) => {
          const content = (
            <span
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap px-6 text-xs font-semibold tracking-wide text-[#E6B65C] transition-colors sm:px-10"
            >
              <span className="font-bold text-[#E59819]">
                {item.icon || "✦"}
              </span>

              <span>{item.message}</span>

              {item.href && (
                <FiArrowRight className="h-3 w-3 text-[#E6B65C]" />
              )}
            </span>
          );

          if (item.href) {
            return item.href.startsWith("/") ? (
              <Link
                key={`${item._id}-${index}`}
                to={item.href}
                className="transition-colors hover:text-[#FFD98A]"
              >
                {content}
              </Link>
            ) : (
              <a
                key={`${item._id}-${index}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FFD98A]"
              >
                {content}
              </a>
            );
          }

          return (
            <span key={`${item._id}-${index}`}>
              {content}
            </span>
          );
        })}
      </div>

      <style>{`
        .announcement-track {
          animation: announcement-scroll 28s linear infinite;
          will-change: transform;
        }

        .announcement-track:hover {
          animation-play-state: paused;
        }

        @keyframes announcement-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .announcement-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
