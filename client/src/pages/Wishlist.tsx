import { FiHeart, FiShoppingCart, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";

const wishlist = [
  {
    _id: "1",
    name: "Eco Gift Hamper",
    slug: "eco-gift-hamper",
    image:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=700",
    price: 899,
    mrp: 1099,
  },
  {
    _id: "2",
    name: "Handmade Notebook",
    slug: "handmade-notebook",
    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=700",
    price: 349,
    mrp: 449,
  },
];

const Wishlist = () => {
  return (
    <section className="container py-16">
      <div className="mb-10">
        <p className="font-semibold uppercase tracking-widest text-[#315C43]">
          Saved Products
        </p>

        <h1
          className="mt-3 text-5xl font-bold"
          style={{
            fontFamily: "Playfair Display",
          }}
        >
          My Wishlist
        </h1>
      </div>

      {wishlist.length === 0 ? (
        <div className="rounded-3xl border bg-white p-20 text-center">
          <FiHeart
            size={70}
            className="mx-auto text-[#315C43]"
          />

          <h2 className="mt-6 text-3xl font-semibold">
            Your Wishlist is Empty
          </h2>

          <p className="mt-4 text-gray-500">
            Save your favourite eco-friendly products
            and purchase them later.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex rounded-xl bg-[#315C43] px-8 py-4 font-semibold text-white"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {wishlist.map((item) => (
            <div
              key={item._id}
              className="overflow-hidden rounded-3xl border bg-white"
            >
              <Link to={`/product/${item.slug}`}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-72 w-full object-cover"
                />
              </Link>

              <div className="p-6">
                <h3 className="text-2xl font-semibold">
                  {item.name}
                </h3>

                <div className="mt-4 flex items-center gap-3">
                  <span className="text-2xl font-bold text-[#315C43]">
                    ₹{item.price}
                  </span>

                  <span className="text-gray-400 line-through">
                    ₹{item.mrp}
                  </span>
                </div>

                <div className="mt-8 flex gap-3">
                  <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#315C43] py-3 font-semibold text-white">
                    <FiShoppingCart />
                    Add to Cart
                  </button>

                  <button className="flex h-12 w-12 items-center justify-center rounded-xl border text-red-500">
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Wishlist;