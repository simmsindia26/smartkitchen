import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import api from "../../services/api";
import defaultHeroImg from "../../assets/hero.jpg";
interface HeroSlide {
  _id?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  image?: {
    url?: string;
  };
  primaryButton?: {
    text?: string;
    link?: string;
  };
  secondaryButton?: {
    text?: string;
    link?: string;
  };
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    title: "Smart Kitchen",
    subtitle: "Upgrade Your Kitchen",
    description: "Discover premium kitchen essentials designed for everyday living.",
    image: {
      url: defaultHeroImg,
    },
    primaryButton: {
      text: "Shop Now",
      link: "/shop",
    },
  },
];

const Hero = () => {
  const [slides, setSlides] = useState<HeroSlide[]>(DEFAULT_SLIDES);
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const response = await api.get("/hero");

        if (Array.isArray(response.data) && response.data.length > 0) {
          setSlides(response.data);
          setCurrent(0);
        }
      } catch (error) {
        console.error("Failed to fetch hero slides:", error);
      }
    };

    fetchSlides();
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (slides.length <= 1 || isHovered) return;

    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slides.length, isHovered]);

  const slide = slides[current];

  if (!slide) return null;

  return (
    <section
      className="relative w-full overflow-hidden bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Banner */}
      <div className="relative w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative w-full"
          >
            {/* Banner Image */}
            <img
              src={slide.image?.url || defaultHeroImg}
              alt={slide.title || "Smart Kitchen Banner"}
              className="w-full h-auto block select-none"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/20" />

            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center">
              <div className="w-full px-5 sm:px-10 md:px-16 lg:px-20">
                <div className="max-w-xl">
                  {/* Badge */}
                  {slide.badge && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="inline-block mb-3"
                    >
                      <span className="bg-amber-500 text-black text-xs sm:text-sm font-semibold px-4 py-2 rounded-full">
                        {slide.badge}
                      </span>
                    </motion.div>
                  )}

                  {/* Title */}
                  {slide.title && (
                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 }}
                      className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg"
                    >
                      {slide.title}
                    </motion.h1>
                  )}

                  {/* Subtitle */}
                  {slide.subtitle && (
                    <motion.h2
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 }}
                      className="mt-3 text-base sm:text-xl md:text-2xl text-white font-medium drop-shadow-md"
                    >
                      {slide.subtitle}
                    </motion.h2>
                  )}

                  {/* Description */}
                  {slide.description && (
                    <motion.p
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 }}
                      className="mt-3 text-sm sm:text-base md:text-lg text-white/90 max-w-lg drop-shadow-md"
                    >
                      {slide.description}
                    </motion.p>
                  )}

                  {/* Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap gap-3 mt-5 sm:mt-7"
                  >
                    {/* Primary Button */}
                    <Link
                      to={slide.primaryButton?.link || "/shop"}
                      className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 bg-amber-500 hover:bg-amber-400 text-black font-semibold text-sm sm:text-base rounded-full shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      {slide.primaryButton?.text || "Shop Now"}
                    </Link>

                    {/* Secondary Button */}
                    {slide.secondaryButton?.text &&
                      slide.secondaryButton?.link && (
                        <Link
                          to={slide.secondaryButton.link}
                          className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 border-2 border-white text-white font-semibold text-sm sm:text-base rounded-full hover:bg-white hover:text-black transition-all duration-300"
                        >
                          {slide.secondaryButton.text}
                        </Link>
                      )}
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Previous Button */}
      {slides.length > 1 && (
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-black rounded-full p-2 sm:p-3 shadow-lg transition-all"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Next Button */}
      {slides.length > 1 && (
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white text-black rounded-full p-2 sm:p-3 shadow-lg transition-all"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Pagination Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                current === index
                  ? "w-8 bg-amber-500"
                  : "w-2.5 bg-white/70 hover:bg-white"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Hero;