import { useState } from "react";

interface Props {
  description: string;
}

const tabs = ["Description", "Specifications", "Shipping", "Care"];

const ProductDescription = ({ description }: Props) => {
  const [activeTab, setActiveTab] = useState("Description");

  return (
    <section className="mt-16 border-t border-[hsl(var(--ink))/0.15] pt-12">
      {/* Tab Navigation - Cut Paper Badges */}
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-8">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-150 paper-border ${
                isActive
                  ? "bg-[hsl(var(--primary))] text-[hsl(var(--paper))] shadow-paper-sm translate-x-0.5 translate-y-0.5"
                  : "bg-[hsl(var(--paper))] text-[hsl(var(--ink))] hover:bg-[hsl(var(--clay))]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Tab Content Body - Clean & Borderless Flow */}
      <div className="py-2">
        {activeTab === "Description" && (
          <div
            className="prose prose-neutral max-w-none text-base leading-relaxed font-sans text-[hsl(var(--ink))]
              prose-headings:font-display prose-headings:font-black prose-headings:text-[hsl(var(--primary))]
              prose-a:text-[hsl(var(--accent))] prose-strong:text-[hsl(var(--ink))]"
            dangerouslySetInnerHTML={{
              __html: description,
            }}
          />
        )}

        {activeTab === "Specifications" && (
          <div className="max-w-2xl divide-y divide-[hsl(var(--ink))/0.15] font-mono text-sm">
            <div className="py-3 flex justify-between items-center">
              <span className="font-bold text-[hsl(var(--ink))] uppercase tracking-wider">
                Material
              </span>
              <span className="text-[hsl(var(--ink))/0.8]">
                Upcycled / Eco-Friendly
              </span>
            </div>

            <div className="py-3 flex justify-between items-center">
              <span className="font-bold text-[hsl(var(--ink))] uppercase tracking-wider">
                Handmade
              </span>
              <span className="text-[hsl(var(--ink))/0.8]">Yes</span>
            </div>

            <div className="py-3 flex justify-between items-center">
              <span className="font-bold text-[hsl(var(--ink))] uppercase tracking-wider">
                Sustainable
              </span>
              <span className="text-[hsl(var(--ink))/0.8]">100%</span>
            </div>

            <div className="py-3 flex justify-between items-center">
              <span className="font-bold text-[hsl(var(--ink))] uppercase tracking-wider">
                Brand
              </span>
              <span className="font-bold text-[hsl(var(--primary))]">
                Beyond Waste
              </span>
            </div>
          </div>
        )}

        {activeTab === "Shipping" && (
          <ul className="space-y-4 max-w-2xl font-mono text-xs sm:text-sm leading-relaxed text-[hsl(var(--ink))]">
            <li className="flex items-start gap-3">
              <span className="inline-block bg-[hsl(var(--mustard))] text-[hsl(var(--ink))] font-bold px-2 py-0.5 paper-border shrink-0">
                01
              </span>
              <p className="pt-0.5">
                Orders are processed within 1–2 business days.
              </p>
            </li>

            <li className="flex items-start gap-3">
              <span className="inline-block bg-[hsl(var(--mustard))] text-[hsl(var(--ink))] font-bold px-2 py-0.5 paper-border shrink-0">
                02
              </span>
              <p className="pt-0.5">
                Delivery generally takes 3–7 business days depending on your
                location.
              </p>
            </li>

            <li className="flex items-start gap-3">
              <span className="inline-block bg-[hsl(var(--mustard))] text-[hsl(var(--ink))] font-bold px-2 py-0.5 paper-border shrink-0">
                03
              </span>
              <p className="pt-0.5">
                Tracking details will be shared immediately after dispatch.
              </p>
            </li>
          </ul>
        )}

        {activeTab === "Care" && (
          <div className="space-y-4 max-w-2xl font-mono text-xs sm:text-sm leading-relaxed text-[hsl(var(--ink))]">
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[hsl(var(--accent))] shrink-0"></span>
              Keep away from excessive moisture.
            </p>

            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[hsl(var(--accent))] shrink-0"></span>
              Clean gently using a soft dry cloth.
            </p>

            <p className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[hsl(var(--accent))] shrink-0"></span>
              Store in a cool and dry place.
            </p>

            <p className="mt-4 p-4 bg-[hsl(var(--clay))] text-[hsl(var(--ink))] paper-border text-xs leading-relaxed italic">
              Note: As every product is handcrafted from reclaimed materials,
              slight variations are natural and make every piece unique.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductDescription;