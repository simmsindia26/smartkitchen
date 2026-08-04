import { useEffect, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";

import api from "../../services/api";

interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  featured: boolean;
  status: "ACTIVE" | "DRAFT" | "OUT_OF_STOCK";
  category?: {
    name: string;
  };
  images: {
    url: string;
  }[];
}

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("");

  const getProducts = async () => {
    try {
      setLoading(true);

      const res = await api.get("/products", {
        params: {
          search: keyword,
        },
      });

      setProducts(res.data.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const deleteProduct = async (id: string) => {
    const confirm = window.confirm(
      "Delete this product?"
    );

    if (!confirm) return;

    try {
      await api.delete(`/products/${id}`);

      getProducts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>

      {/* Header */}

      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Products
          </h1>

          <p className="mt-2 text-slate-500">
            Manage all your products.
          </p>

        </div>

        <Link
          to="/products/add"
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white"
        >

          <Plus size={18} />

          Add Product

        </Link>

      </div>

      {/* Search */}

      <div className="mb-6 flex flex-col gap-4 rounded-3xl border bg-white p-5 lg:flex-row">

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-4 top-4 text-slate-400"
          />

          <input
            value={keyword}
            onChange={(e) =>
              setKeyword(e.target.value)
            }
            placeholder="Search product..."
            className="h-12 w-full rounded-xl border pl-11 pr-4 outline-none"
          />

        </div>

        <button
          onClick={getProducts}
          className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-white"
        >

          <RefreshCw size={18} />

          Search

        </button>

      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-3xl border bg-white">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="px-6 py-4 text-left">
                  Image
                </th>

                <th className="text-left">
                  Product
                </th>

                <th className="text-left">
                  Category
                </th>

                <th className="text-left">
                  Price
                </th>

                <th className="text-left">
                  Stock
                </th>

                <th className="text-left">
                  Status
                </th>

                <th className="text-center">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {loading ? (
                <tr>

                  <td
                    colSpan={7}
                    className="py-20 text-center"
                  >
                    Loading...
                  </td>

                </tr>
              ) : products.length === 0 ? (
                <tr>

                  <td
                    colSpan={7}
                    className="py-20 text-center"
                  >
                    No Products Found
                  </td>

                </tr>
              ) : (
                products.map((product) => (
                  <tr
                    key={product._id}
                    className="border-t"
                  >

                    <td className="px-6 py-4">

                      <img
                        src={
                          product.images[0]?.url
                        }
                        className="h-14 w-14 rounded-xl object-cover"
                      />

                    </td>

                    <td>

                      <h4 className="font-semibold">
                        {product.name}
                      </h4>

                      <p className="text-sm text-slate-500">
                        {product.slug}
                      </p>

                    </td>

                    <td>
                      {product.category?.name}
                    </td>

                    <td>
                      ${product.price}
                    </td>

                    <td>
                      {product.stock}
                    </td>

                    <td>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold

                        ${
                          product.status ===
                          "ACTIVE"
                            ? "bg-green-100 text-green-700"
                            : product.status ===
                              "DRAFT"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {product.status}
                      </span>

                    </td>

                    <td>

                      <div className="flex justify-center gap-3">

                        <Link
                          to={`/products/${product.slug}`}
                          className="rounded-lg bg-slate-100 p-2"
                        >
                          <Eye size={18} />
                        </Link>

                        <Link
                          to={`/products/edit/${product._id}`}
                          className="rounded-lg bg-blue-100 p-2 text-blue-700"
                        >
                          <Pencil size={18} />
                        </Link>

                        <button
                          onClick={() =>
                            deleteProduct(
                              product._id
                            )
                          }
                          className="rounded-lg bg-red-100 p-2 text-red-700"
                        >
                          <Trash2 size={18} />
                        </button>

                      </div>

                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Products;