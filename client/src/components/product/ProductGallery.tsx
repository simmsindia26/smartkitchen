import { useState } from "react";

interface Image {
  url: string;
  public_id?: string;
}

interface Props {
  images: Image[];
}

const ProductGallery = ({ images }: Props) => {
  const [selected, setSelected] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full min-h-[300px] paper-border shadow-paper flex items-center justify-center p-8">
        <span className="font-mono text-sm text-[hsl(var(--ink))/0.5] uppercase tracking-wider">
          No Image Available
        </span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-[96px_1fr] gap-4 sm:gap-6 items-start">
      {/* Thumbnail Bar */}
      <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 scrollbar-none">
        {images.map((image, index) => {
          const isSelected = selected === index;
          return (
            <button
              key={index}
              onClick={() => setSelected(index)}
              className={`group relative aspect-square w-20 md:w-full flex-shrink-0 paper-border transition-all duration-200 overflow-hidden ${
                isSelected
                  ? "shadow-paper bg-[hsl(var(--paper))] translate-x-1 translate-y-0.5"
                  : "opacity-70 hover:opacity-100 hover:shadow-paper-sm"
              }`}
            >
              <img
                src={image.url}
                alt={`Thumbnail ${index + 1}`}
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Active Indicator Badge */}
              {isSelected && (
                <span className="absolute top-1 left-1 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] font-mono font-bold text-[9px] px-1.5 py-0.5 uppercase tracking-wider paper-border">
                  #{index + 1}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Image Display - Auto-adjusts height to image ratio */}
      <div className="relative paper-border shadow-paper overflow-hidden group flex items-center justify-center bg-[hsl(var(--paper))] transition-all duration-300">
        <img
          src={images[selected]?.url}
          alt={`Product Image ${selected + 1}`}
          className="w-full h-auto max-h-[650px] object-contain transition-all duration-300 group-hover:scale-[1.02]"
        />

        {/* Dynamic Image Counter Pill */}
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 bg-[hsl(var(--paper))] text-[hsl(var(--ink))] font-mono font-bold text-xs uppercase tracking-wider px-3 py-1.5 paper-border shadow-paper-sm">
            {selected + 1} / {images.length}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductGallery;