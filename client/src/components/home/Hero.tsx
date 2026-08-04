import { useEffect, useMemo, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
  primaryButton: {
    text: string;
    link: string;
  };
  secondaryButton: {
    text: string;
    link: string;
  };
  active: boolean;
  order: number;
}

// Auto-run interval set to exactly 6 seconds
const AUTO_TIME = 6000;

const Hero = () => {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    loadSlides();
  }, []);

  const loadSlides = async () => {
    try {
      const res = await api.get("/hero");
      setSlides(res.data.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const totalSlides = slides.length;

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;

    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    }, AUTO_TIME);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [totalSlides, isPaused]);

  const nextSlide = () => {
    setCurrent((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const previousSlide = () => {
    setCurrent((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const slide = useMemo(() => slides[current], [slides, current]);

  if (loading) {
    return (
      <section className="h-screen flex items-center justify-center bg-[hsl(var(--background))]">
        <div className="animate-pulse font-display text-lg tracking-widest text-[hsl(var(--primary))] uppercase">
          Loading Masterpieces...
        </div>
      </section>
    );
  }

  if (!slide) return null;

  return (
    <section 
      className="relative overflow-hidden bg-[hsl(var(--background))]  pb-16 md:pt-32 md:pb-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide._id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-[80vh] md:min-h-[85vh] flex items-center"
        >
          {/* Background Image with Gradient Overlay */}
         {/* Single Background Image with Responsive Focal Point */}
          <div className="absolute inset-0">
            <img
              src={slide.image.url}
              alt={slide.title}
              // Base class (mobile): centers the image.
              // lg class (desktop): shifts focus to the right to capture the full scene/product.
              className="h-full w-full object-cover object-center lg:object-right"
            />
            {/* Gradient Overlay remains the same to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/40 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/55 lg:to-black/30" />
          </div>

  
          <div className="container relative z-20 mx-auto grid items-center gap-8 md:gap-12 px-4 md:px-6 py-8 pt-4 lg:grid-cols-12">
            
            {/* LEFT COLUMN: Dynamic Text Content */}
            <motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="space-y-4 md:space-y-6 lg:col-span-7"
            >
          

              {/* Title & Subtitle */}
              <div className="space-y-2 pt-16">


              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 md:gap-5 pt-2">
                {slide.primaryButton?.text && (
                  <Link
                    to={slide.primaryButton.link}
                    className="bg-[hsl(var(--primary))] text-center px-6 md:px-8 py-3.5 md:py-4 font-bold uppercase tracking-wider text-white paper-border shadow-paper transition-all hover:bg-[hsl(var(--accent))] hover:scale-105 active:translate-x-1 active:translate-y-1 text-sm md:text-base"
                  >
                    {slide.primaryButton.text} →
                  </Link>
                )}

                {slide.secondaryButton?.text && (
                  <Link
                    to={slide.secondaryButton.link}
                    className="bg-white text-center px-6 md:px-8 py-3.5 md:py-4 font-bold uppercase tracking-wider text-[hsl(var(--primary))] paper-border shadow-paper transition-all hover:bg-[hsl(var(--clay))] hover:text-black hover:scale-105 active:translate-x-1 active:translate-y-1 text-sm md:text-base"
                  >
                    {slide.secondaryButton.text}
                  </Link>
                )}
              </div>

              {/* Statistics Panel */}
              <div className="grid grid-cols-3 gap-2.5 md:gap-4 pt-2 md:pt-8 max-w-xl">
                <div className="bg-white p-3 md:p-4 text-center paper-border shadow-paper rotate-[-2deg]">
                  <h3 className="font-display text-xl md:text-3xl font-bold text-[hsl(var(--primary))]">
                    500+
                  </h3>
                  <p className="mt-0.5 md:mt-1 text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-700">
                    Recycled
                  </p>
                </div>

                <div className="bg-[hsl(var(--clay))] p-3 md:p-4 text-center paper-border shadow-paper rotate-[2deg]">
                  <h3 className="font-display text-xl md:text-3xl font-bold text-gray-900">
                    150+
                  </h3>
                  <p className="mt-0.5 md:mt-1 text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-900">
                    Customers
                  </p>
                </div>

                <div className="bg-[hsl(var(--mustard))] p-3 md:p-4 text-center paper-border shadow-paper rotate-[-1deg]">
                  <h3 className="font-display text-xl md:text-3xl font-bold text-[hsl(var(--primary))]">
                    20+
                  </h3>
                  <p className="mt-0.5 md:mt-1 text-[10px] md:text-xs font-bold uppercase tracking-wider text-gray-900">
                    Eco Events
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Stacked Paper Image Frame (Visible on Desktop) */}
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative hidden items-center justify-center lg:flex lg:col-span-5"
            >
              <div className="relative w-full max-w-md">
                {/* Back Paper Frames */}
                <div className="absolute inset-0 translate-x-6 translate-y-6 rotate-3 bg-[hsl(var(--mustard))] paper-border shadow-paper" />
                <div className="absolute inset-0 -translate-x-4 translate-y-2 -rotate-2 bg-[hsl(var(--clay))] paper-border shadow-paper" />

                {/* Main Dynamic Image Container */}
                <div className="relative overflow-hidden bg-white p-3 paper-border shadow-paper-lg rotate-1">
                  <img
                    src={slide.image.url}
                    alt={slide.title}
                    className="h-[440px] xl:h-[480px] w-full object-cover transition duration-700 hover:scale-105"
                  />
                  <div className="border-t-2 border-black bg-white py-3 text-center">
                    <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[hsl(var(--primary))]">
                      ★ HANDCRAFTED • ECO FRIENDLY ★
                    </span>
                  </div>
                </div>

                {/* Floating Animated Badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute -bottom-8 -left-8 flex items-center gap-3 bg-[hsl(var(--accent))] p-4 paper-border shadow-paper rotate-[-4deg]"
                >
                  <div className="flex h-10 w-10 items-center justify-center bg-white text-xl paper-border">
                    ♻
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-[hsl(var(--mustard))]">
                      Sustainable
                    </p>
                    <p className="font-display font-bold text-sm text-white">
                      Recycled Materials
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slider Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={previousSlide}
            className="absolute left-2 md:left-4 top-1/2 z-35 flex h-10 w-10 md:h-12 md:w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black/40 text-white backdrop-blur transition hover:bg-white hover:text-black cursor-pointer shadow-lg"
            aria-label="Previous slide"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 md:right-4 top-1/2 z-35 flex h-10 w-10 md:h-12 md:w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black/40 text-white backdrop-blur transition hover:bg-white hover:text-black cursor-pointer shadow-lg"
            aria-label="Next slide"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      {/* Pagination Bullets */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 z-35 flex -translate-x-1/2 gap-2.5">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                current === index
                  ? "w-8 md:w-10 bg-[hsl(var(--mustard))]"
                  : "w-2.5 bg-white/60 hover:bg-white"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Decorative Bottom Paper Strip */}
      <div className="absolute bottom-0 left-0 h-3 md:h-4 w-full bg-[hsl(var(--paper))] border-t-4 border-[hsl(var(--ink))] z-30 pointer-events-none" />
    </section>
  );
};

export default Hero;