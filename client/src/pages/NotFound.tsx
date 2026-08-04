import { Link } from "react-router-dom";
import { FiArrowLeft, FiHome } from "react-icons/fi";

const NotFound = () => {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6">
      <div className="max-w-2xl text-center">

        <h1
          className="text-[130px] font-bold leading-none text-[#315C43]"
          style={{ fontFamily: "Playfair Display" }}
        >
          404
        </h1>

        <h2
          className="mt-6 text-5xl font-bold"
          style={{ fontFamily: "Playfair Display" }}
        >
          Page Not Found
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600">
          Sorry, the page you are looking for doesn't exist,
          has been moved, or was removed.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-xl bg-[#315C43] px-8 py-4 font-semibold text-white"
          >
            <FiHome />
            Back Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-3 rounded-xl border px-8 py-4 font-semibold"
          >
            <FiArrowLeft />
            Go Back
          </button>

        </div>
      </div>
    </section>
  );
};

export default NotFound;