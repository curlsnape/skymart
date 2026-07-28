import { Link, useLoaderData } from "react-router-dom";
import { FaStar, FaArrowLeft, FaShoppingCart } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ProductDetails = () => {
  const product = useLoaderData();

  return (
    <>
      <Navbar />

      <section className="bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="bg-white rounded-2xl p-10 shadow-xl">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-96 object-contain"
              />
            </div>

            <div>
              <span className="inline-block bg-violet-600/10 text-violet-400 px-3 py-1.5 rounded-full text-sm font-medium border border-violet-500/20 capitalize">
                {product.category}
              </span>

              <h1 className="text-3xl md:text-4xl font-bold mt-5 text-white leading-tight">
                {product.title}
              </h1>

              <div className="flex items-center gap-3 mt-5">
                <p className="text-yellow-500 font-semibold flex items-center gap-1.5">
                  <FaStar />
                  {product.rating.rate}
                </p>
                <p className="text-gray-500">
                  ({product.rating.count} Reviews)
                </p>
              </div>

              <h2 className="text-4xl text-violet-400 font-bold mt-8">
                ${product.price}
              </h2>

              <p className="mt-8 text-gray-400 leading-8">
                {product.description}
              </p>

              <div className="flex gap-4 mt-10">
                <button className="flex items-center gap-2 bg-violet-600 text-white px-8 py-3.5 rounded-lg hover:bg-violet-700 transition-colors font-semibold shadow-lg shadow-violet-600/20">
                  <FaShoppingCart />
                  Buy Now
                </button>

                <Link
                  to="/shop"
                  className="flex items-center gap-2 border border-white/15 text-white px-8 py-3.5 rounded-lg hover:bg-white/5 transition-colors font-medium"
                >
                  <FaArrowLeft className="text-sm" />
                  Back
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ProductDetails;
