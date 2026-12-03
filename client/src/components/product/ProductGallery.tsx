import { useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiSun,
} from "react-icons/fi";

interface Image {
  url: string;
  public_id?: string;
}

interface Props {
  images: Image[];
}

const ProductGallery = ({ images }: Props) => {
  const [selected, setSelected] = useState(0);

  /* ---------------------------------------------
     NO IMAGES
  --------------------------------------------- */

  if (!images || images.length === 0) {
    return (
      <div
        className="
          flex
          min-h-[350px]
          w-full
          items-center
          justify-center
          border
          border-white/10
          bg-[#E59819]/15 text-[#E59819]
          p-8
        "
      >
        <div className="text-center">
          <FiSun className="mx-auto mb-3 h-7 w-7 text-[#A6B57A]" />

          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A806F]">
            No Image Available
          </span>
        </div>
      </div>
    );
  }

  /* ---------------------------------------------
     NAVIGATION
  --------------------------------------------- */

  const previousImage = () => {
    setSelected((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setSelected((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 md:grid-cols-[88px_1fr] lg:grid-cols-[96px_1fr]">

      {/* =========================================
          THUMBNAILS
      ========================================== */}

      <div
        className="
          order-2
          flex
          gap-3
          overflow-x-auto
          pb-1
          scrollbar-none
          md:order-1
          md:flex-col
          md:overflow-x-visible
          md:overflow-y-auto
          md:pb-0
          md:max-h-[650px]
        "
      >
        {images.map((image, index) => {
          const isSelected = selected === index;

          return (
            <button
              key={image.public_id || index}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`View product image ${index + 1}`}
              className={`
                group
                relative
                aspect-square
                w-[72px]
                shrink-0
                overflow-hidden
                border
                bg-[#131418]/85 text-white
                transition-all
                duration-200
                sm:w-20
                md:w-full
                ${
                  isSelected
                    ? "border-[#718B43] ring-2 ring-[#DCE4C7]"
                    : "border-white/10 opacity-70 hover:border-[#BFCB9F] hover:opacity-100"
                }
              `}
            >
              <img
                src={image.url}
                alt={`Product thumbnail ${index + 1}`}
                loading="lazy"
                className="
                  h-full
                  w-full
                  object-cover
                  transition-transform
                  duration-300
                  group-hover:scale-105
                "
              />

              {/* Selected Overlay */}
              {isSelected && (
                <div className="absolute inset-0 bg-[#536A35]/10" />
              )}

              {/* Selected Indicator */}
              {isSelected && (
                <span
                  className="
                    absolute
                    bottom-1.5
                    left-1.5
                    flex
                    h-5
                    w-5
                    items-center
                    justify-center
                    bg-[#536A35]
                    text-[9px]
                    font-bold
                    text-white
                  "
                >
                  {index + 1}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* =========================================
          MAIN IMAGE
      ========================================== */}

      <div
        className="
          order-1
          relative
          flex
          min-h-[350px]
          items-center
          justify-center
          overflow-hidden
          border
          border-white/10
          bg-[#14151B]
          sm:min-h-[450px]
          md:order-2
          md:min-h-[500px]
          lg:min-h-[600px]
        "
      >
        {/* Soft Background Decoration */}
        <div
          className="
            pointer-events-none
            absolute
            -right-20
            -top-20
            h-48
            w-48
            rounded-full
            bg-[#E8EED9]
            opacity-60
            blur-3xl
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-20
            -left-20
            h-48
            w-48
            rounded-full
            bg-[rgba(229,152,25,0.15)]
            opacity-50
            blur-3xl
          "
        />

        {/* Main Image */}
        <img
          src={images[selected]?.url}
          alt={`Product Image ${selected + 1}`}
          className="
            relative
            z-10
            max-h-[650px]
            w-full
            object-contain
            p-4
            transition-transform
            duration-500
            ease-out
            group-hover:scale-[1.02]
            sm:p-6
            md:p-8
          "
        />

        {/* =========================================
            PREVIOUS BUTTON
        ========================================== */}

        {images.length > 1 && (
          <button
            type="button"
            onClick={previousImage}
            aria-label="Previous image"
            className="
              absolute
              left-3
              top-1/2
              z-20
              flex
              h-10
              w-10
              -translate-y-1/2
              items-center
              justify-center
              border
              border-[#D9DDCC]
              bg-[#14151B]/90
              text-[#536A35]
              shadow-sm
              backdrop-blur-sm
              transition-all
              duration-200
              hover:border-[#AEBE87]
              hover:bg-[#E59819]/15 text-[#E59819]
              sm:left-4
            "
          >
            <FiChevronLeft className="h-5 w-5" />
          </button>
        )}

        {/* =========================================
            NEXT BUTTON
        ========================================== */}

        {images.length > 1 && (
          <button
            type="button"
            onClick={nextImage}
            aria-label="Next image"
            className="
              absolute
              right-3
              top-1/2
              z-20
              flex
              h-10
              w-10
              -translate-y-1/2
              items-center
              justify-center
              border
              border-[#D9DDCC]
              bg-[#14151B]/90
              text-[#536A35]
              shadow-sm
              backdrop-blur-sm
              transition-all
              duration-200
              hover:border-[#AEBE87]
              hover:bg-[#E59819]/15 text-[#E59819]
              sm:right-4
            "
          >
            <FiChevronRight className="h-5 w-5" />
          </button>
        )}

        {/* =========================================
            IMAGE COUNTER
        ========================================== */}

        {images.length > 1 && (
          <div
            className="
              absolute
              bottom-4
              right-4
              z-20
              flex
              items-center
              gap-1.5
              border
              border-[#D9DDCC]
              bg-[#14151B]/90
              px-3
              py-1.5
              text-xs
              font-semibold
              text-[#536A35]
              shadow-sm
              backdrop-blur-sm
            "
          >
            <span>{selected + 1}</span>

            <span className="text-[#A0A598]">
              /
            </span>

            <span>{images.length}</span>
          </div>
        )}

        {/* =========================================
            IMAGE TYPE / NATURAL BADGE
        ========================================== */}

        <div
          className="
            absolute
            left-4
            top-4
            z-20
            flex
            items-center
            gap-1.5
            border
            border-white/70
            bg-[#131418]/85 text-white/85
            px-3
            py-1.5
            text-[10px]
            font-semibold
            uppercase
            tracking-[0.1em]
            text-[#64783E]
            shadow-sm
            backdrop-blur-sm
          "
        >
          <FiSun className="h-3 w-3 text-[#C6A548]" />
          Natural
        </div>

        {/* =========================================
            FULLSCREEN-STYLE VISUAL BUTTON
            (keeps current functionality simple)
        ========================================== */}

        <div
          className="
            absolute
            bottom-4
            left-4
            z-20
            flex
            h-9
            w-9
            items-center
            justify-center
            border
            border-[#D9DDCC]
            bg-[#14151B]/90
            text-[#536A35]
            shadow-sm
            backdrop-blur-sm
          "
          title="Product image"
        >
          <FiMaximize2 className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
};

export default ProductGallery;
