import { useState } from "react";
import {
  FiInfo,
  FiPackage,
  FiTruck,
  FiHeart,
  FiDownload,
  FiSun,
} from "react-icons/fi";

interface Props {
  description: string;
  productType?: "PHYSICAL" | "DIGITAL";
}

const ProductDescription = ({
  description,
  productType = "PHYSICAL",
}: Props) => {
  const tabs =
    productType === "DIGITAL"
      ? ["Description", "Specifications", "Download"]
      : ["Description", "Specifications", "Shipping", "Care"];

  const [activeTab, setActiveTab] = useState("Description");

  return (
    <section className="mt-14 border-t border-[#E4E2D5] pt-10 md:mt-16 md:pt-12">
      <div className="mx-auto max-w-5xl">

        {/* =========================================
            SECTION INTRO
        ========================================== */}

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#71805B]">
            <FiSun className="h-4 w-4 text-[#C6A548]" />
            Product Information
          </div>

          <h2
            className="text-2xl font-bold text-[#294536] md:text-3xl"
            style={{
              fontFamily: "Playfair Display, serif",
            }}
          >
            Know Your Product
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#7A806F]">
            Learn more about the product, its details, delivery,
            and care instructions.
          </p>
        </div>

        {/* =========================================
            TAB NAVIGATION
        ========================================== */}

        <div className="mb-8 overflow-x-auto">
          <div className="flex min-w-max border-b border-[#E4E2D5]">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`
                    relative
                    flex
                    items-center
                    gap-2
                    px-4
                    py-3
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[0.08em]
                    transition-all
                    duration-200
                    sm:px-5
                    sm:text-sm
                    ${
                      isActive
                        ? "text-[#294536]"
                        : "text-[#8A8F82] hover:text-[#536A35]"
                    }
                  `}
                >
                  {tab === "Description" && (
                    <FiInfo className="h-3.5 w-3.5" />
                  )}

                  {tab === "Specifications" && (
                    <FiSun className="h-3.5 w-3.5" />
                  )}

                  {tab === "Shipping" && (
                    <FiTruck className="h-3.5 w-3.5" />
                  )}

                  {tab === "Care" && (
                    <FiHeart className="h-3.5 w-3.5" />
                  )}

                  {tab === "Download" && (
                    <FiDownload className="h-3.5 w-3.5" />
                  )}

                  {tab}

                  {/* Active underline */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-full bg-[#6C7E32]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================
            TAB CONTENT
        ========================================== */}

        <div className="min-h-[180px]">

          {/* =========================================
              DESCRIPTION
          ========================================== */}

          {activeTab === "Description" && (
            <div
              className="
                prose
                prose-neutral
                max-w-none
                text-sm
                leading-7
                text-[#5F685D]

                prose-headings:font-semibold
                prose-headings:text-[#294536]

                prose-p:mb-4
                prose-p:text-[#5F685D]

                prose-strong:text-[#294536]

                prose-a:text-[#6C7E32]
                prose-a:no-underline
                hover:prose-a:underline

                prose-li:text-[#5F685D]

                prose-ul:my-4
                prose-ol:my-4
              "
              dangerouslySetInnerHTML={{
                __html:
                  description ||
                  "<p>No description available.</p>",
              }}
            />
          )}

          {/* =========================================
              SPECIFICATIONS
          ========================================== */}

          {activeTab === "Specifications" && (
            <div className="max-w-3xl overflow-hidden border border-[#E4E2D5] bg-white">

              {/* Product Type */}
              <div className="flex flex-col gap-2 border-b border-[#E8E7DC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7C806F]">
                  Product Type
                </span>

                <span className="font-medium text-[#294536]">
                  {productType === "DIGITAL"
                    ? "Digital Product"
                    : "Physical Product"}
                </span>
              </div>

              {/* Physical Specifications */}
              {productType === "PHYSICAL" && (
                <>
                  <div className="flex flex-col gap-2 border-b border-[#E8E7DC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7C806F]">
                      Product Nature
                    </span>

                    <span className="font-medium text-[#294536]">
                      Natural & Ayurvedic
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 border-b border-[#E8E7DC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7C806F]">
                      Ingredients
                    </span>

                    <span className="font-medium text-[#294536]">
                      Naturally Sourced
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 border-b border-[#E8E7DC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7C806F]">
                      Quality
                    </span>

                    <span className="font-medium text-[#294536]">
                      Carefully Crafted
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 border-b border-[#E8E7DC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7C806F]">
                      Sustainability
                    </span>

                    <span className="font-medium text-[#294536]">
                      Eco Conscious
                    </span>
                  </div>
                </>
              )}

              {/* Digital Specifications */}
              {productType === "DIGITAL" && (
                <>
                  <div className="flex flex-col gap-2 border-b border-[#E8E7DC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7C806F]">
                      Delivery
                    </span>

                    <span className="font-medium text-[#294536]">
                      Digital Download
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 border-b border-[#E8E7DC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7C806F]">
                      Shipping
                    </span>

                    <span className="font-medium text-[#294536]">
                      Not Required
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 border-b border-[#E8E7DC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7C806F]">
                      Availability
                    </span>

                    <span className="font-medium text-[#294536]">
                      Instant Access
                    </span>
                  </div>
                </>
              )}

              {/* Brand */}
              <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#7C806F]">
                  Brand
                </span>

                <span className="font-semibold text-[#6C7E32]">
                  WellDigit
                </span>
              </div>
            </div>
          )}

          {/* =========================================
              SHIPPING
          ========================================== */}

          {activeTab === "Shipping" &&
            productType === "PHYSICAL" && (
              <div className="max-w-3xl">

                <div className="mb-6 border border-[#E4E2D5] bg-[#F7F9ED] p-5 md:p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#E6EDD2] text-[#536A35]">
                      <FiTruck className="h-5 w-5" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#294536]">
                        Simple & Reliable Delivery
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-[#6F776B]">
                        We carefully pack your order and make
                        sure it reaches you safely.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">

                  {/* Step 01 */}
                  <div className="flex items-start gap-4">
                    <span
                      className="
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-[#E9F0D8]
                        text-xs
                        font-bold
                        text-[#536A35]
                      "
                    >
                      01
                    </span>

                    <div>
                      <h4 className="font-semibold text-[#294536]">
                        Order Processing
                      </h4>

                      <p className="mt-1 text-sm leading-6 text-[#737A70]">
                        Orders are generally processed within
                        1–2 business days.
                      </p>
                    </div>
                  </div>

                  {/* Step 02 */}
                  <div className="flex items-start gap-4">
                    <span
                      className="
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-[#FFF1C9]
                        text-xs
                        font-bold
                        text-[#78621D]
                      "
                    >
                      02
                    </span>

                    <div>
                      <h4 className="font-semibold text-[#294536]">
                        Delivery
                      </h4>

                      <p className="mt-1 text-sm leading-6 text-[#737A70]">
                        Delivery generally takes 3–7 business
                        days depending on your location.
                      </p>
                    </div>
                  </div>

                  {/* Step 03 */}
                  <div className="flex items-start gap-4">
                    <span
                      className="
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-[#F4E8DD]
                        text-xs
                        font-bold
                        text-[#87674E]
                      "
                    >
                      03
                    </span>

                    <div>
                      <h4 className="font-semibold text-[#294536]">
                        Tracking
                      </h4>

                      <p className="mt-1 text-sm leading-6 text-[#737A70]">
                        Tracking details will be shared after
                        your order has been dispatched.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          {/* =========================================
              CARE
          ========================================== */}

          {activeTab === "Care" &&
            productType === "PHYSICAL" && (
              <div className="max-w-3xl">

                <div className="grid gap-4 sm:grid-cols-3">

                  <div className="border border-[#E4E2D5] bg-white p-5">
                    <FiSun className="mb-3 h-5 w-5 text-[#C6A548]" />

                    <h3 className="font-semibold text-[#294536]">
                      Store Well
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#737A70]">
                      Keep the product in a cool, clean and
                      dry place.
                    </p>
                  </div>

                  <div className="border border-[#E4E2D5] bg-white p-5">
                    <FiHeart className="mb-3 h-5 w-5 text-[#8B8060]" />

                    <h3 className="font-semibold text-[#294536]">
                      Handle Gently
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#737A70]">
                      Handle and use the product carefully
                      to maintain its quality.
                    </p>
                  </div>

                  <div className="border border-[#E4E2D5] bg-white p-5">
                    <FiPackage className="mb-3 h-5 w-5 text-[#6C7E32]" />

                    <h3 className="font-semibold text-[#294536]">
                      Keep Protected
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#737A70]">
                      Keep packaging securely closed when
                      the product is not in use.
                    </p>
                  </div>
                </div>

                {/* Care Note */}
                <div
                  className="
                    mt-6
                    border-l-4
                    border-[#C6A548]
                    bg-[#FFF9E8]
                    px-5
                    py-4
                  "
                >
                  <p className="text-sm leading-6 text-[#685D3A]">
                    <strong className="font-semibold text-[#54491F]">
                      Natural product note:
                    </strong>{" "}
                    Slight variations in colour, texture or
                    appearance may occur naturally and are not
                    necessarily a sign of a quality issue.
                  </p>
                </div>
              </div>
            )}

          {/* =========================================
              DIGITAL DOWNLOAD
          ========================================== */}

          {activeTab === "Download" &&
            productType === "DIGITAL" && (
              <div className="max-w-3xl">

                <div className="border border-[#DCE4C7] bg-[#F5F8EA] p-6 md:p-8">

                  <div className="flex items-start gap-4">

                    <div
                      className="
                        flex
                        h-12
                        w-12
                        shrink-0
                        items-center
                        justify-center
                        bg-[#E3EBCF]
                        text-[#536A35]
                      "
                    >
                      <FiDownload className="h-5 w-5" />
                    </div>

                    <div>
                      <h3
                        className="text-xl font-bold text-[#294536]"
                        style={{
                          fontFamily:
                            "Playfair Display, serif",
                        }}
                      >
                        Your Digital Product
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-[#687162]">
                        Your digital product will become
                        available for download after your
                        purchase has been successfully completed.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#DCE4C7] pt-5">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#536A35]">
                      <FiSun className="h-4 w-4 text-[#C6A548]" />

                      Instant digital access
                    </div>

                    <p className="mt-2 text-xs leading-6 text-[#7A806F]">
                      No physical shipping is required for
                      this product. Download instructions will
                      be provided after purchase.
                    </p>
                  </div>

                </div>
              </div>
            )}
        </div>
      </div>
    </section>
  );
};

export default ProductDescription;
