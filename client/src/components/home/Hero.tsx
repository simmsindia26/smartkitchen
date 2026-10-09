import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Leaf,
} from "lucide-react";
import api from "../../services/api";

interface HeroSlide {
  _id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image: {
    url: string;
  };
  primaryButton?: {
    text: string;
    link: string;
  };
  secondaryButton?: {
    text: string;
    link: string;
  };
  active: boolean;
  order: number;
}

const AUTO_TIME = 6000;

const Hero = () => {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* =========================
     LOAD SLIDES
  ========================= */

  useEffect(() => {
    const loadSlides = async () => {
      try {
        const res = await api.get("/hero");

        setSlides(res.data.data || []);
      } catch (error) {
        console.error("Failed to load hero slides:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSlides();
  }, []);

  /* =========================
     AUTOPLAY
  ========================= */

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    timerRef.current = setInterval(() => {
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, AUTO_TIME);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [slides.length, isPaused]);

  /* =========================
     NAVIGATION
  ========================= */

  const nextSlide = () => {
    if (!slides.length) return;

    setCurrent((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  const previousSlide = () => {
    if (!slides.length) return;

    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <section className="flex min-h-[500px] items-center justify-center bg-[#FFFDF5]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#294536]/15 border-t-[#6C7E32]" />
      </section>
    );
  }

  if (!slides.length) return null;

  const slide = slides[current];

  return (
    <section
      className="relative w-full overflow-hidden bg-[#294536]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide._id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65 }}
          className="
            relative
            h-[520px]
            w-full
            sm:h-[580px]
            md:h-[640px]
            lg:h-[700px]
            xl:h-[720px]
          "
        >
          {/* =========================
              IMAGE
          ========================= */}

          <motion.img
            key={slide.image.url}
            src={slide.image.url}
            alt={slide.title || "WellDigit wellness"}
            initial={{ scale: 1.045 }}
            animate={{ scale: 1 }}
            transition={{
              duration: 6,
              ease: "linear",
            }}
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
              object-center
            "
          />

          {/* =========================
              CLEAN OVERLAY
          ========================= */}

          {/* Overall subtle darkening */}
          <div className="absolute inset-0 bg-black/10" />

          {/* Left content gradient */}
          <div
            className="
              absolute
              inset-y-0
              left-0
              w-full
              bg-gradient-to-r
              from-[#111C15]/75
              via-[#111C15]/40
              to-transparent
              sm:w-[82%]
              md:w-[70%]
            "
          />

          {/* Bottom gradient for navigation */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/45 to-transparent" />

          {/* =========================
              CONTENT
          ========================= */}

          <div className="absolute inset-0 z-10 flex items-center">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
              <div className="max-w-[620px] text-white">
                {/* Badge */}
                {slide.badge && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.15 }}
                    className="mb-5"
                  >
                    <span
                      className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        border
                        border-white/25
                        bg-white/10
                        px-4
                        py-2
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-[0.18em]
                        text-white
                        shadow-lg
                        backdrop-blur-xl
                        sm:text-xs
                      "
                    >
                      <Leaf className="h-3.5 w-3.5 text-[#E4D59B]" />
                      {slide.badge}
                    </span>
                  </motion.div>
                )}

                {/* Title */}
                {slide.title && (
                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.2 }}
                    className="
                      max-w-2xl
                      font-display
                      text-4xl
                      font-semibold
                      leading-[1.08]
                      tracking-tight
                      text-white
                      drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)]
                      sm:text-5xl
                      md:text-6xl
                      lg:text-7xl
                    "
                  >
                    {slide.title}
                  </motion.h1>
                )}

                {/* Subtitle */}
                {slide.subtitle && (
                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="
                      mt-4
                      max-w-xl
                      text-base
                      font-medium
                      leading-7
                      text-white/90
                      drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]
                      sm:text-lg
                      md:text-xl
                    "
                  >
                    {slide.subtitle}
                  </motion.p>
                )}

                {/* Description */}
                {slide.description && (
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.36 }}
                    className="
                      mt-3
                      hidden
                      max-w-lg
                      text-sm
                      leading-6
                      text-white/75
                      md:block
                    "
                  >
                    {slide.description}
                  </motion.p>
                )}

                {/* CTA */}
                {slide.primaryButton?.text && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.42 }}
                    className="mt-7"
                  >
                    <Link
                      to={slide.primaryButton.link}
                      className="
                        group
                        inline-flex
                        items-center
                        gap-3
                        rounded-full
                        border
                        border-white/30
                        bg-white/90
                        px-5
                        py-3
                        text-sm
                        font-semibold
                        text-[#294536]
                        shadow-[0_10px_30px_rgba(0,0,0,0.18)]
                        backdrop-blur-xl
                        transition-all
                        duration-300
                        hover:-translate-y-0.5
                        hover:bg-white
                        hover:shadow-[0_14px_35px_rgba(0,0,0,0.22)]
                        sm:px-6
                        sm:py-3.5
                      "
                    >
                      {slide.primaryButton.text}

                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#294536] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={14} />
                      </span>
                    </Link>
                  </motion.div>
                )}

                {/* Secondary Button */}
                {slide.secondaryButton?.text && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.48 }}
                    className="mt-3"
                  >
                    <Link
                      to={slide.secondaryButton.link}
                      className="
                        inline-flex
                        items-center
                        rounded-full
                        px-2
                        py-1
                        text-xs
                        font-medium
                        text-white/80
                        transition
                        hover:text-white
                      "
                    >
                      {slide.secondaryButton.text}
                      <ArrowUpRight
                        size={13}
                        className="ml-1"
                      />
                    </Link>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* =========================
          PREVIOUS ARROW
      ========================= */}

      {slides.length > 1 && (
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous slide"
          className="
            absolute
            left-3
            top-1/2
            z-20
            flex
            h-9
            w-9
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-white/25
            bg-black/15
            text-white
            shadow-lg
            backdrop-blur-xl
            transition-all
            duration-300
            hover:bg-white
            hover:text-[#294536]
            sm:left-5
            sm:h-10
            sm:w-10
            md:left-7
            md:h-11
            md:w-11
          "
        >
          <ChevronLeft size={20} />
        </button>
      )}

      {/* =========================
          NEXT ARROW
      ========================= */}

      {slides.length > 1 && (
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="
            absolute
            right-3
            top-1/2
            z-20
            flex
            h-9
            w-9
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-white/25
            bg-black/15
            text-white
            shadow-lg
            backdrop-blur-xl
            transition-all
            duration-300
            hover:bg-white
            hover:text-[#294536]
            sm:right-5
            sm:h-10
            sm:w-10
            md:right-7
            md:h-11
            md:w-11
          "
        >
          <ChevronRight size={20} />
        </button>
      )}

      {/* =========================
          SLIDER DOTS
      ========================= */}

      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {slides.map((item, index) => (
            <button
              type="button"
              key={item._id || index}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`
                h-1.5
                rounded-full
                transition-all
                duration-300
                ${
                  current === index
                    ? "w-8 bg-[#C6A548]"
                    : "w-1.5 bg-white/50 hover:bg-white/80"
                }
              `}
            />
          ))}
        </div>
      )}

      {/* Thin bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 z-20 h-0.5 bg-gradient-to-r from-transparent via-[#C6A548]/80 to-transparent" />
    </section>
  );
};

export default Hero;