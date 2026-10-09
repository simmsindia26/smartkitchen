import { useEffect, useState } from "react";

import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  RefreshCw,
  Package,
  Download,
} from "lucide-react";

import { Link } from "react-router-dom";

import { toast } from "sonner";

import api from "../../services/api";

interface Product {
  _id: string;

  name: string;

  slug: string;

  productType:
    | "PHYSICAL"
    | "DIGITAL";

  price: number;

  discountPrice: number;

  stock: number;

  featured: boolean;

  status:
    | "ACTIVE"
    | "DRAFT"
    | "OUT_OF_STOCK";

  category?: {
    _id: string;
    name: string;
    slug: string;
  };

  images?: {
    url: string;
  }[];

  digitalProduct?: {
    fileType?: string;
    fileName?: string;
    fileUrl?: string;
    fileSize?: number;
  };
}

const Products = () => {
  const [products, setProducts] =
    useState<Product[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [keyword, setKeyword] =
    useState("");

  /* ======================================================================== */
  /* GET PRODUCTS                                                             */
  /* ======================================================================== */

  const getProducts = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        "/products",
        {
          params: {
            search: keyword,
          },
        }
      );

      setProducts(
        res.data?.data?.products || []
      );
    } catch (error) {
      console.error(
        "Failed to load products:",
        error
      );

      toast.error(
        "Unable to load products."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ======================================================================== */
  /* INITIAL LOAD                                                             */
  /* ======================================================================== */

  useEffect(() => {
    getProducts();
  }, []);

  /* ======================================================================== */
  /* DELETE PRODUCT                                                           */
  /* ======================================================================== */

  const deleteProduct = async (
    id: string
  ) => {
    const confirmDelete =
      window.confirm(
        "Delete this product?"
      );

    if (!confirmDelete) return;

    try {
      /*
       * ADMIN DELETE USES PRODUCT ID
       */

      await api.delete(
        `/products/${id}`
      );

      toast.success(
        "Product deleted successfully."
      );

      getProducts();
    } catch (error) {
      console.error(
        "Delete product error:",
        error
      );

      toast.error(
        "Unable to delete product."
      );
    }
  };

  /* ======================================================================== */
  /* FORMAT FILE SIZE                                                         */
  /* ======================================================================== */

  const formatFileSize = (
    bytes?: number
  ) => {
    if (!bytes) return "";

    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(
        bytes / 1024
      ).toFixed(1)} KB`;
    }

    return `${(
      bytes /
      1024 /
      1024
    ).toFixed(2)} MB`;
  };

  /* ======================================================================== */
  /* RENDER                                                                   */
  /* ======================================================================== */

  return (
    <div>

      {/* ================================================================== */}
      {/* HEADER                                                             */}
      {/* ================================================================== */}

      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Products
          </h1>

          <p className="mt-2 text-slate-500">
            Manage physical and digital products.
          </p>

        </div>

        <Link
          to="/products/add"
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white hover:bg-emerald-700"
        >
          <Plus size={18} />

          Add Product
        </Link>

      </div>

      {/* ================================================================== */}
      {/* SEARCH                                                             */}
      {/* ================================================================== */}

      <div className="mb-6 flex flex-col gap-4 rounded-3xl border bg-white p-5 lg:flex-row">

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            value={keyword}
            onChange={(e) =>
              setKeyword(
                e.target.value
              )
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getProducts();
              }
            }}
            placeholder="Search product..."
            className="h-12 w-full rounded-xl border pl-11 pr-4 outline-none focus:border-emerald-500"
          />

        </div>

        <button
          onClick={getProducts}
          className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-white hover:bg-slate-800"
        >
          <RefreshCw size={18} />

          Search
        </button>

      </div>

      {/* ================================================================== */}
      {/* TABLE                                                              */}
      {/* ================================================================== */}

      <div className="overflow-hidden rounded-3xl border bg-white">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="px-6 py-4 text-left">
                  Image
                </th>

                <th className="px-4 py-4 text-left">
                  Product
                </th>

                <th className="px-4 py-4 text-left">
                  Type
                </th>

                <th className="px-4 py-4 text-left">
                  Category
                </th>

                <th className="px-4 py-4 text-left">
                  Price
                </th>

                <th className="px-4 py-4 text-left">
                  Stock
                </th>

                <th className="px-4 py-4 text-left">
                  Status
                </th>

                <th className="px-4 py-4 text-center">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {/* ======================================================== */}
              {/* LOADING                                                   */}
              {/* ======================================================== */}

              {loading && (
                <tr>

                  <td
                    colSpan={8}
                    className="py-20 text-center text-slate-500"
                  >
                    Loading products...
                  </td>

                </tr>
              )}

              {/* ======================================================== */}
              {/* EMPTY                                                     */}
              {/* ======================================================== */}

              {!loading &&
                products.length === 0 && (
                  <tr>

                    <td
                      colSpan={8}
                      className="py-20 text-center text-slate-500"
                    >
                      No Products Found
                    </td>

                  </tr>
                )}

              {/* ======================================================== */}
              {/* PRODUCTS                                                  */}
              {/* ======================================================== */}

              {!loading &&
                products.map(
                  (product) => (
                    <tr
                      key={
                        product._id
                      }
                      className="border-t hover:bg-slate-50"
                    >

                      {/* ================================================= */}
                      {/* IMAGE                                             */}
                      {/* ================================================= */}

                      <td className="px-6 py-4">

                        <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-slate-100">

                          {product
                            .images?.[0]
                            ?.url ? (
                            <img
                              src={
                                product
                                  .images[0]
                                  .url
                              }
                              alt={
                                product.name
                              }
                              className="h-full w-full object-cover"
                            />
                          ) : product.productType ===
                            "DIGITAL" ? (
                            <Download
                              size={24}
                              className="text-slate-400"
                            />
                          ) : (
                            <Package
                              size={24}
                              className="text-slate-400"
                            />
                          )}

                        </div>

                      </td>

                      {/* ================================================= */}
                      {/* PRODUCT                                           */}
                      {/* ================================================= */}

                      <td className="px-4">

                        <h4 className="font-semibold">
                          {
                            product.name
                          }
                        </h4>

                        <p className="max-w-[220px] truncate text-sm text-slate-500">
                          {
                            product.slug
                          }
                        </p>

                      </td>

                      {/* ================================================= */}
                      {/* PRODUCT TYPE                                       */}
                      {/* ================================================= */}

                      <td className="px-4">

                        {product.productType ===
                        "DIGITAL" ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">

                            <Download
                              size={13}
                            />

                            DIGITAL

                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">

                            <Package
                              size={13}
                            />

                            PHYSICAL

                          </span>
                        )}

                      </td>

                      {/* ================================================= */}
                      {/* CATEGORY                                          */}
                      {/* ================================================= */}

                      <td className="px-4">

                        {
                          product
                            .category
                            ?.name ||
                          "-"
                        }

                      </td>

                      {/* ================================================= */}
                      {/* PRICE                                             */}
                      {/* ================================================= */}

                      <td className="px-4">

                        <div className="font-semibold">
                          ₹
                          {product.discountPrice >
                          0
                            ? product.discountPrice
                            : product.price}
                        </div>

                        {product.discountPrice >
                          0 && (
                          <div className="text-sm text-slate-400 line-through">
                            ₹
                            {
                              product.price
                            }
                          </div>
                        )}

                      </td>

                      {/* ================================================= */}
                      {/* STOCK                                             */}
                      {/* ================================================= */}

                      <td className="px-4">

                        {product.productType ===
                        "DIGITAL" ? (
                          <span className="text-sm font-medium text-purple-600">
                            Unlimited
                          </span>
                        ) : (
                          <span
                            className={
                              product.stock <=
                              0
                                ? "font-semibold text-red-600"
                                : product.stock <=
                                  5
                                ? "font-semibold text-orange-600"
                                : "font-medium text-slate-700"
                            }
                          >
                            {
                              product.stock
                            }
                          </span>
                        )}

                      </td>

                      {/* ================================================= */}
                      {/* STATUS                                            */}
                      {/* ================================================= */}

                      <td className="px-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            product.status ===
                            "ACTIVE"
                              ? "bg-green-100 text-green-700"
                              : product.status ===
                                "DRAFT"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {
                            product.status
                          }
                        </span>

                      </td>

                      {/* ================================================= */}
                      {/* ACTION                                             */}
                      {/* ================================================= */}

                      <td className="px-4">

                        <div className="flex justify-center gap-3">

                          {/* VIEW */}

                          <Link
                            to={`/products/${product._id}`}
                            title="View Product"
                            className="rounded-lg bg-slate-100 p-2 hover:bg-slate-200"
                          >
                            <Eye
                              size={18}
                            />
                          </Link>

                          {/* EDIT */}

                          <Link
                            to={`/products/edit/${product._id}`}
                            title="Edit Product"
                            className="rounded-lg bg-blue-100 p-2 text-blue-700 hover:bg-blue-200"
                          >
                            <Pencil
                              size={18}
                            />
                          </Link>

                          {/* DELETE */}

                          <button
                            onClick={() =>
                              deleteProduct(
                                product._id
                              )
                            }
                            title="Delete Product"
                            className="rounded-lg bg-red-100 p-2 text-red-700 hover:bg-red-200"
                          >
                            <Trash2
                              size={18}
                            />
                          </button>

                        </div>

                      </td>

                    </tr>
                  )
                )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Products;