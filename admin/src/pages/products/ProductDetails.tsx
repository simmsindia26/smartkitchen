import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Pencil,
  Package,
  Star,
  FileText,
  Download,
  Video,
  Music,
  FileArchive,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

import api from "../../services/api";
import DOMPurify from "dompurify";

interface Product {
  _id: string;

  name: string;

  slug: string;

  productType: "PHYSICAL" | "DIGITAL";

  shortDescription?: string;

  description?: string;

  price: number;

  discountPrice: number;

  stock: number;

  weight?: number;

  height?: number;

  length?: number;

  breadth?: number;

  sku?: string;

  featured: boolean;

  status: string;

  images?: {
    url: string;
    public_id?: string;
  }[];

  digitalProduct?: {
    fileType?: string;
    fileUrl?: string;
    public_id?: string;
    fileName?: string;
    fileSize?: number;
    duration?: number;
  };

  category?: {
    _id: string;
    name: string;
    slug: string;
  } | string;

  categories?: ({
    _id: string;
    name: string;
    slug: string;
  } | string)[];

  festival?: {
    _id: string;
    name: string;
    slug: string;
  };

  brand?: {
    _id: string;
    name: string;
    slug?: string;
  };
}

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/products/admin/${id}`);

      setProduct(res.data?.data || null);
    } catch (error) {
      console.error("Failed to load product:", error);

      toast.error("Unable to load product.");
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes || bytes <= 0) {
      return "-";
    }

    const units = ["Bytes", "KB", "MB", "GB"];

    let size = bytes;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
      size /= 1024;
      unitIndex++;
    }

    return `${size.toFixed(unitIndex === 0 ? 0 : 2)} ${
      units[unitIndex]
    }`;
  };

  const getDigitalIcon = (fileType?: string) => {
    switch (fileType) {
      case "VIDEO":
        return <Video size={22} />;

      case "AUDIO":
        return <Music size={22} />;

      case "ZIP":
        return <FileArchive size={22} />;

      default:
        return <FileText size={22} />;
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-slate-500">
          Loading Product...
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center">
        <Package
          size={48}
          className="mb-4 text-slate-300"
        />

        <h2 className="text-2xl font-bold">
          Product Not Found
        </h2>

        <Link
          to="/products"
          className="mt-5 rounded-xl bg-slate-900 px-5 py-3 text-white"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  const finalPrice =
    product.discountPrice > 0
      ? product.discountPrice
      : product.price;

  const discount =
    product.discountPrice > 0 &&
    product.price > 0
      ? Math.round(
          ((product.price - product.discountPrice) /
            product.price) *
            100
        )
      : 0;

  const isDigital =
    product.productType === "DIGITAL";

  return (
    <div className="space-y-8">

      {/* HEADER */}

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

        <div>
          <Link
            to="/products"
            className="mb-3 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft size={16} />
            Back to Products
          </Link>

          <h1 className="text-4xl font-bold">
            {product.name}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            /{product.slug}
          </p>
        </div>

        <Link
          to={`/products/edit/${product._id}`}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
          <Pencil size={18} />
          Edit Product
        </Link>

      </div>

      {/* PRODUCT */}

      <div className="grid gap-8 lg:grid-cols-2">

        {/* IMAGES */}

        <div className="rounded-3xl border bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center justify-between">

            <h2 className="text-xl font-bold">
              Product Images
            </h2>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isDigital
                  ? "bg-purple-100 text-purple-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {product.productType}
            </span>

          </div>

          <div className="grid grid-cols-2 gap-4">

            {product.images &&
            product.images.length > 0 ? (
              product.images.map(
                (image, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-2xl bg-slate-100"
                  >
                    <img
                      src={image.url}
                      alt={`${product.name} ${
                        index + 1
                      }`}
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                )
              )
            ) : (
              <div className="col-span-2 flex aspect-square items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                No Images
              </div>
            )}

          </div>

        </div>

        {/* INFORMATION */}

        <div className="space-y-6">

          <div className="rounded-3xl border bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-xl font-bold">
                Product Information
              </h2>

              {product.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                  <Star
                    size={13}
                    fill="currentColor"
                  />
                  Featured
                </span>
              )}

            </div>

            <div className="space-y-4">

              <Info
                label="Product Name"
                value={product.name}
              />

              <Info
                label="Product Type"
                value={product.productType}
              />

              <Info
                label="SKU"
                value={product.sku || "-"}
              />

              <Info
                label="Categories"
                value={
                  product.categories?.length
                    ? product.categories
                        .map((category) =>
                          typeof category === "string" ? category : category.name
                        )
                        .join(", ")
                    : product.category
                      ? typeof product.category === "string"
                        ? product.category
                        : product.category.name
                      : "-"
                }
              />

              <Info
                label="Brand"
                value={product.brand?.name || "-"}
              />
              <Info
                label="Festival"
                value={
                  product.festival?.name || "-"
                }
              />

              {!isDigital && (
                <>
                  <Info
                    label="Stock"
                    value={String(product.stock)}
                  />
                  <Info
                    label="Weight"
                    value={`${product.weight ?? 0} kg`}
                  />
                  <Info
                    label="Dimensions (L × B × H)"
                    value={`${product.length ?? 0} × ${product.breadth ?? 0} × ${product.height ?? 0} m`}
                  />
                </>
              )}

              {isDigital && (
                <Info
                  label="Stock"
                  value="Unlimited"
                />
              )}

              <Info
                label="Price"
                value={`₹${product.price.toLocaleString(
                  "en-IN"
                )}`}
              />

              <Info
                label="Discount Price"
                value={
                  product.discountPrice > 0
                    ? `₹${product.discountPrice.toLocaleString(
                        "en-IN"
                      )}`
                    : "-"
                }
              />

              <Info
                label="Selling Price"
                value={`₹${finalPrice.toLocaleString(
                  "en-IN"
                )}`}
              />

              {discount > 0 && (
                <Info
                  label="Discount"
                  value={`${discount}% OFF`}
                />
              )}

              <div className="flex items-center justify-between border-b pb-4">

                <span className="text-sm text-slate-500">
                  Status
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    product.status === "ACTIVE"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {product.status}
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* DIGITAL PRODUCT */}

      {isDigital && (
        <div className="rounded-3xl border bg-white p-6 shadow-sm">

          <div className="mb-6 flex items-center justify-between">

            <div>
              <h2 className="text-xl font-bold">
                Digital Product
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Digital file associated with this product
              </p>
            </div>

            <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
              {getDigitalIcon(
                product.digitalProduct?.fileType
              )}
            </div>

          </div>

          {product.digitalProduct?.fileUrl ? (
            <div className="rounded-2xl border bg-slate-50 p-5">

              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-purple-600 shadow-sm">
                    {getDigitalIcon(
                      product.digitalProduct
                        ?.fileType
                    )}
                  </div>

                  <div>

                    <p className="font-semibold text-slate-900">
                      {product.digitalProduct
                        ?.fileName ||
                        "Digital File"}
                    </p>

                    <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500">

                      <span>
                        Type:{" "}
                        {product.digitalProduct
                          ?.fileType || "OTHER"}
                      </span>

                      <span>
                        Size:{" "}
                        {formatFileSize(
                          product.digitalProduct
                            ?.fileSize
                        )}
                      </span>

                    </div>

                  </div>

                </div>

                <a
                  href={
                    product.digitalProduct.fileUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-medium text-white hover:bg-purple-700"
                >
                  <Download size={18} />
                  Open Digital File
                </a>

              </div>

            </div>
          ) : (
            <div className="rounded-2xl bg-red-50 p-5 text-sm text-red-600">
              No digital file has been uploaded.
            </div>
          )}

        </div>
      )}

      {/* SHORT DESCRIPTION */}

      {product.shortDescription && (
        <div className="rounded-3xl border bg-white p-6 shadow-sm">

          <h2 className="mb-4 text-xl font-bold">
            Short Description
          </h2>

          <p className="leading-7 text-slate-600">
            {product.shortDescription}
          </p>

        </div>
      )}

      {/* DESCRIPTION */}

      <div className="rounded-3xl border bg-white p-6 shadow-sm">

        <h2 className="mb-5 text-xl font-bold">
          Description
        </h2>

        <div
          className="prose max-w-none text-slate-600"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(
              product.description ||
                "<p>No description available.</p>"
            ),
          }}
        />

      </div>

    </div>
  );
};

const Info = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => {
  return (
    <div className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">

      <span className="text-sm text-slate-500">
        {label}
      </span>

      <span className="text-right font-medium text-slate-900">
        {value}
      </span>

    </div>
  );
};

export default ProductDetails;