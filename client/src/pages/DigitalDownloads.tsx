import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiDownload,
  FiFileText,
  FiVideo,
  FiMusic,
  FiArchive,
  FiBookOpen,
  FiExternalLink,
} from "react-icons/fi";

import api from "../services/api";

interface DigitalProduct {
  _id: string;
  name: string;
  slug?: string;

  image?: string;

  digitalProduct?: {
    fileType?: string;
    fileName?: string;
    fileSize?: number;
    duration?: number;
  };

  price: number;
  quantity: number;

  orderId: string;
  purchasedAt: string;
  orderStatus: string;
}

const getFileIcon = (fileType?: string) => {
  switch (fileType) {
    case "PDF":
    case "DOCUMENT":
      return <FiFileText size={22} />;

    case "EBOOK":
      return <FiBookOpen size={22} />;

    case "VIDEO":
      return <FiVideo size={22} />;

    case "AUDIO":
      return <FiMusic size={22} />;

    case "ZIP":
      return <FiArchive size={22} />;

    default:
      return <FiDownload size={22} />;
  }
};

const formatFileSize = (bytes?: number) => {
  if (!bytes || bytes <= 0) {
    return "";
  }

  const units = ["B", "KB", "MB", "GB"];

  let size = bytes;
  let index = 0;

  while (size >= 1024 && index < units.length - 1) {
    size /= 1024;
    index++;
  }

  return `${size.toFixed(
    size >= 10 || index === 0 ? 0 : 1
  )} ${units[index]}`;
};

const DigitalDownloads = () => {
  const [products, setProducts] = useState<DigitalProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState<string | null>(null);

  useEffect(() => {
    fetchDownloads();
  }, []);

  const fetchDownloads = async () => {
    try {
      setLoading(true);

      const res = await api.get("/orders/digital-products");

      setProducts(res.data.data || []);
    } catch (error: any) {
      console.error(error.response?.data);

      toast.error(
        error.response?.data?.message ||
          "Unable to load your digital products."
      );
    } finally {
      setLoading(false);
    }
  };

const downloadProduct = async (
  productId: string,
  productName: string
) => {
  try {
    setDownloading(productId);

    const response = await api.get(
      `/orders/digital-products/${productId}/download`,
      {
        responseType: "blob",
      }
    );

    const contentType =
      typeof response.headers["content-type"] === "string"
        ? response.headers["content-type"]
        : "application/octet-stream";

    const blob = new Blob([response.data], {
      type: contentType,
    });

    const url = window.URL.createObjectURL(blob);

    let fileName = productName
      .replace(/[^a-z0-9]/gi, "-")
      .replace(/-+/g, "-")
      .toLowerCase();

    const contentDisposition =
      response.headers["content-disposition"];

    if (typeof contentDisposition === "string") {
      const match = contentDisposition.match(
        /filename="?([^"]+)"?/i
      );

      if (match?.[1]) {
        fileName = match[1];
      }
    }

    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.URL.revokeObjectURL(url);

    toast.success("Download started.");
  } catch (error: any) {
    console.error(error.response?.data);

    toast.error(
      error.response?.data?.message ||
        "Unable to download this product."
    );
  } finally {
    setDownloading(null);
  }
};
  if (loading) {
    return (
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <div className="bg-[hsl(var(--paper))] p-12 text-center paper-border shadow-paper">
          <h2
            className="text-3xl font-black"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            Loading your digital products...
          </h2>
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto max-w-6xl px-4 py-16">
      {/* Header */}
      <div className="mb-10 bg-[hsl(var(--paper))] p-8 paper-border shadow-paper">
        <div className="flex items-start gap-5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[hsl(var(--primary))] text-white paper-border">
            <FiDownload size={26} />
          </div>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
              Your Library
            </p>

            <h1
              className="mt-1 text-4xl font-black text-[hsl(var(--ink))] md:text-5xl"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              My Digital Products
            </h1>

            <p className="mt-3 max-w-2xl text-sm text-gray-600">
              Access the digital products you have purchased.
              Your downloads are securely linked to your account.
            </p>
          </div>
        </div>
      </div>

      {/* Empty */}
      {products.length === 0 ? (
        <div className="bg-[hsl(var(--paper))] p-14 text-center paper-border shadow-paper">
          <FiDownload
            size={52}
            className="mx-auto text-[hsl(var(--primary))]"
          />

          <h2
            className="mt-5 text-3xl font-black"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            No Digital Products Yet
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm text-gray-600">
            Digital products that you purchase will appear here.
          </p>

          <Link
            to="/digital-products"
            className="mt-7 inline-block bg-[hsl(var(--primary))] px-6 py-3 font-mono text-xs font-bold uppercase text-white paper-border shadow-paper-sm hover:opacity-90"
          >
            Browse Digital Products
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {products.map((product) => {
            const fileType =
              product.digitalProduct?.fileType || "FILE";

            const fileSize = formatFileSize(
              product.digitalProduct?.fileSize
            );

            const isDownloading =
              downloading === product._id;

            return (
              <div
                key={`${product.orderId}-${product._id}`}
                className="bg-[hsl(var(--paper))] p-5 paper-border shadow-paper transition hover:-translate-y-0.5 md:p-6"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-center">
                  {/* Product image/icon */}
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden bg-[hsl(var(--background))] paper-border">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[hsl(var(--primary))]">
                        {getFileIcon(fileType)}
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="flex items-center gap-1 bg-[hsl(var(--primary))] px-2.5 py-1 font-mono text-[9px] font-bold uppercase text-white">
                        {getFileIcon(fileType)}
                        {fileType}
                      </span>

                      <span className="bg-green-50 px-2.5 py-1 font-mono text-[9px] font-bold uppercase text-[#315C43]">
                        Digital
                      </span>

                      {product.orderStatus ===
                        "DELIVERED" && (
                        <span className="bg-green-50 px-2.5 py-1 font-mono text-[9px] font-bold uppercase text-[#315C43]">
                          Available
                        </span>
                      )}
                    </div>

                    <h2
                      className="mt-3 text-2xl font-black text-[hsl(var(--ink))]"
                      style={{ fontFamily: "Fraunces, serif" }}
                    >
                      {product.name}
                    </h2>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase text-gray-500">
                      {product.digitalProduct?.fileName && (
                        <span>
                          File:{" "}
                          {product.digitalProduct.fileName}
                        </span>
                      )}

                      {fileSize && (
                        <span>
                          Size: {fileSize}
                        </span>
                      )}

                      <span>
                        Purchased:{" "}
                        {new Date(
                          product.purchasedAt
                        ).toLocaleDateString("en-IN")}
                      </span>

                      <span>
                        Order #
                        {product.orderId
                          .slice(-8)
                          .toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-3 md:w-48">
                    <button
                      type="button"
                      disabled={isDownloading}
                      onClick={() =>
                        downloadProduct(
                          product._id,
                          product.name
                        )
                      }
                      className="flex items-center justify-center gap-2 bg-[hsl(var(--primary))] px-5 py-3 font-mono text-xs font-bold uppercase text-white paper-border shadow-paper-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FiDownload size={16} />

                      {isDownloading
                        ? "Preparing..."
                        : "Download"}
                    </button>

                    {product.slug && (
                      <Link
                        to={`/product/${product.slug}`}
                        className="flex items-center justify-center gap-2 border px-5 py-3 font-mono text-xs font-bold uppercase transition hover:bg-gray-50"
                      >
                        <FiExternalLink size={15} />
                        View Product
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default DigitalDownloads;