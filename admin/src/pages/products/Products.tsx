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
  Boxes,
  AlertTriangle,
  Tag,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import api from "../../services/api";

interface Product {
  _id: string;
  name: string;
  slug: string;
  productType: "PHYSICAL" | "DIGITAL";
  price: number;
  discountPrice: number;
  stock: number;
  featured: boolean;
  status: "ACTIVE" | "DRAFT" | "OUT_OF_STOCK";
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
  images?: { url: string }[];
  digitalProduct?: {
    fileType?: string;
    fileName?: string;
    fileUrl?: string;
    fileSize?: number;
  };
}

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("");

  const getProducts = async () => {
    try {
      setLoading(true);

      const res = await api.get("/products", {
        params: { search: keyword },
      });

      setProducts(res.data?.data?.products || []);
    } catch (error) {
      console.error("Failed to load products:", error);
      toast.error("Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const deleteProduct = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await api.delete(`/products/${id}`);
      toast.success("Product deleted successfully.");
      getProducts();
    } catch (error) {
      console.error("Delete product error:", error);
      toast.error("Unable to delete product.");
    }
  };

  const getCategoryNames = (product: Product) => {
    if (product.categories?.length) {
      return product.categories
        .map((category) =>
          typeof category === "string" ? category : category.name
        )
        .join(", ");
    }

    if (!product.category) return "-";

    return typeof product.category === "string"
      ? product.category
      : product.category.name;
  };

  const physicalProducts = products.filter(
    (p) => p.productType === "PHYSICAL"
  ).length;

  const digitalProducts = products.filter(
    (p) => p.productType === "DIGITAL"
  ).length;

  const lowStockProducts = products.filter(
    (p) => p.productType === "PHYSICAL" && p.stock <= 5
  ).length;

  return (
    <div className="min-h-screen bg-[#090909] p-4 text-white sm:p-6 lg:p-8">

      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Inventory Management
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Products
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Manage your physical and digital product inventory.
          </p>
        </div>

        <Link
          to="/products/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-400"
        >
          <Plus size={18} />
          Add Product
        </Link>
      </div>

      {/* SUMMARY CARDS */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-neutral-400">Total Products</p>
            <Package size={20} className="text-emerald-400" />
          </div>
          <h2 className="mt-4 text-3xl font-bold">{products.length}</h2>
          <p className="mt-1 text-xs text-neutral-500">Loaded products</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-neutral-400">Physical Products</p>
            <Boxes size={20} className="text-blue-400" />
          </div>
          <h2 className="mt-4 text-3xl font-bold">{physicalProducts}</h2>
          <p className="mt-1 text-xs text-neutral-500">Physical inventory</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-neutral-400">Digital Products</p>
            <Download size={20} className="text-purple-400" />
          </div>
          <h2 className="mt-4 text-3xl font-bold">{digitalProducts}</h2>
          <p className="mt-1 text-xs text-neutral-500">Digital inventory</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121212] p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-neutral-400">Low Stock</p>
            <AlertTriangle size={20} className="text-orange-400" />
          </div>
          <h2 className="mt-4 text-3xl font-bold">{lowStockProducts}</h2>
          <p className="mt-1 text-xs text-neutral-500">5 or fewer units</p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#121212] p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
          />

          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") getProducts();
            }}
            placeholder="Search by product name..."
            className="h-12 w-full rounded-xl border border-white/10 bg-[#090909] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-emerald-500"
          />
        </div>

        <button
          onClick={getProducts}
          disabled={loading}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:opacity-50"
        >
          <Search size={17} />
          Search
        </button>

        <button
          onClick={getProducts}
          disabled={loading}
          title="Refresh products"
          className="flex h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#1b1b1b] px-5 text-sm text-neutral-300 transition hover:bg-[#252525] disabled:opacity-50"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* PRODUCT TABLE */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#121212]">

        <div className="flex flex-col justify-between gap-2 border-b border-white/10 px-5 py-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold">Product Inventory</h2>
            <p className="mt-1 text-xs text-neutral-500">
              Products available in your catalogue
            </p>
          </div>

          <span className="w-fit rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-neutral-400">
            {products.length} Products
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">

            <thead>
              <tr className="border-b border-white/10 bg-[#191919] text-xs uppercase tracking-wider text-neutral-500">
                <th className="px-6 py-4 font-medium">Product</th>
                <th className="px-4 py-4 font-medium">Type</th>
                <th className="px-4 py-4 font-medium">Category</th>
                <th className="px-4 py-4 font-medium">Price</th>
                <th className="px-4 py-4 font-medium">Stock</th>
                <th className="px-4 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-center font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan={7} className="py-20 text-center text-sm text-neutral-500">
                    <RefreshCw size={22} className="mx-auto mb-3 animate-spin text-emerald-400" />
                    Loading products...
                  </td>
                </tr>
              )}

              {!loading && products.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-20 text-center">
                    <Package size={35} className="mx-auto mb-3 text-neutral-600" />
                    <p className="font-medium text-neutral-300">No products found</p>
                    <p className="mt-1 text-sm text-neutral-600">
                      Add a product or try a different search.
                    </p>
                  </td>
                </tr>
              )}

              {!loading &&
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="border-b border-white/[0.06] transition hover:bg-white/[0.025]"
                  >

                    {/* PRODUCT */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#202020]">
                          {product.images?.[0]?.url ? (
                            <img
                              src={product.images[0].url}
                              alt={product.name}
                              className="h-full w-full object-cover"
                            />
                          ) : product.productType === "DIGITAL" ? (
                            <Download size={21} className="text-purple-400" />
                          ) : (
                            <Package size={21} className="text-neutral-500" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h4 className="max-w-[230px] truncate text-sm font-semibold text-white">
                            {product.name}
                          </h4>
                          <p className="mt-1 max-w-[230px] truncate text-xs text-neutral-500">
                            {product.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* TYPE */}
                    <td className="px-4 py-4">
                      {product.productType === "DIGITAL" ? (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/20 bg-purple-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-purple-400">
                          <Download size={13} />
                          DIGITAL
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/20 bg-blue-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-blue-400">
                          <Package size={13} />
                          PHYSICAL
                        </span>
                      )}
                    </td>

                    {/* CATEGORY */}
                    <td className="px-4 py-4">
                      <div className="flex max-w-[180px] items-center gap-2 text-sm text-neutral-400">
                        <Tag size={14} className="shrink-0 text-neutral-600" />
                        <span className="truncate">
                          {getCategoryNames(product)}
                        </span>
                      </div>
                    </td>

                    {/* PRICE */}
                    <td className="px-4 py-4">
                      <div className="text-sm font-semibold text-white">
                        ₹{product.discountPrice > 0
                          ? product.discountPrice.toLocaleString("en-IN")
                          : product.price.toLocaleString("en-IN")}
                      </div>

                      {product.discountPrice > 0 && (
                        <div className="mt-1 text-xs text-neutral-600 line-through">
                          ₹{product.price.toLocaleString("en-IN")}
                        </div>
                      )}
                    </td>

                    {/* STOCK */}
                    <td className="px-4 py-4">
                      {product.productType === "DIGITAL" ? (
                        <span className="text-xs font-medium text-purple-400">
                          Unlimited
                        </span>
                      ) : (
                        <span
                          className={`text-sm font-semibold ${
                            product.stock <= 0
                              ? "text-red-400"
                              : product.stock <= 5
                              ? "text-orange-400"
                              : "text-neutral-300"
                          }`}
                        >
                          {product.stock}
                          {product.stock <= 5 && (
                            <span className="ml-2 text-[10px]">
                              {product.stock <= 0 ? "OUT" : "LOW"}
                            </span>
                          )}
                        </span>
                      )}
                    </td>

                    {/* STATUS */}
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold ${
                          product.status === "ACTIVE"
                            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            : product.status === "DRAFT"
                            ? "border-yellow-500/20 bg-yellow-500/10 text-yellow-400"
                            : "border-red-500/20 bg-red-500/10 text-red-400"
                        }`}
                      >
                        {product.status.replace("_", " ")}
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">

                        <Link
                          to={`/products/${product._id}`}
                          title="View Product"
                          className="rounded-lg border border-white/10 bg-white/5 p-2.5 text-neutral-400 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                        >
                          <Eye size={16} />
                        </Link>

                        <Link
                          to={`/products/edit/${product._id}`}
                          title="Edit Product"
                          className="rounded-lg border border-blue-500/20 bg-blue-500/10 p-2.5 text-blue-400 transition hover:bg-blue-500/20"
                        >
                          <Pencil size={16} />
                        </Link>

                        <button
                          onClick={() => deleteProduct(product._id)}
                          title="Delete Product"
                          className="rounded-lg border border-red-500/20 bg-red-500/10 p-2.5 text-red-400 transition hover:bg-red-500/20"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-white/10 px-5 py-4 text-xs text-neutral-500 sm:flex-row">
          <span>Product management</span>
          <span>Showing {products.length} products</span>
        </div>
      </div>
    </div>
  );
};

export default Products;