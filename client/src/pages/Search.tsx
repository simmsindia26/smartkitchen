import { useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import ProductGrid from "../components/product/ProductGrid";

const products = [
  {
    _id: "1",
    name: "Eco Gift Box",
    slug: "eco-gift-box",
    images: [
      {
        url: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=700",
      },
    ],
    salePrice: 799,
    mrp: 999,
    rating: 4.8,
  },
  {
    _id: "2",
    name: "Upcycled Notebook",
    slug: "upcycled-notebook",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=700",
      },
    ],
    salePrice: 349,
    mrp: 449,
    rating: 4.6,
  },
  {
    _id: "3",
    name: "Handmade Bamboo Basket",
    slug: "handmade-bamboo-basket",
    images: [
      {
        url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=700",
      },
    ],
    salePrice: 1299,
    mrp: 1499,
    rating: 4.9,
  },
  {
    _id: "4",
    name: "Eco Friendly Bottle",
    slug: "eco-friendly-bottle",
    images: [
      {
        url: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700",
      },
    ],
    salePrice: 699,
    mrp: 899,
    rating: 4.7,
  },
];

const Search = () => {
  const [keyword, setKeyword] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((item) =>
      item.name.toLowerCase().includes(keyword.toLowerCase())
    );
  }, [keyword]);

  return (
    <section className="container py-16">
      <div className="mx-auto max-w-4xl text-center">

        <h1
          className="text-5xl font-bold"
          style={{
            fontFamily: "Playfair Display",
          }}
        >
          Search Products
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Find sustainable gifts made from recycled and upcycled materials.
        </p>

      </div>

      <div className="mx-auto mt-12 max-w-3xl">

        <div className="flex items-center rounded-2xl border bg-white px-5 shadow-sm">

          <FiSearch className="text-2xl text-gray-400" />

          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search products..."
            className="h-16 w-full border-none bg-transparent px-4 outline-none"
          />

        </div>

      </div>

      <div className="mt-6 text-center text-gray-500">
        {filteredProducts.length} Product
        {filteredProducts.length !== 1 && "s"} Found
      </div>

      <div className="mt-12">

        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : (
          <div className="rounded-3xl border bg-white py-24 text-center">

            <FiSearch className="mx-auto text-6xl text-gray-300" />

            <h2 className="mt-6 text-3xl font-semibold">
              No Products Found
            </h2>

            <p className="mt-4 text-gray-500">
              Try searching with another keyword.
            </p>

          </div>
        )}

      </div>
    </section>
  );
};

export default Search;