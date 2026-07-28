import { Link, useLoaderData } from "react-router-dom";
import { FaTruck, FaShieldAlt, FaMedal, FaArrowRight } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const products = useLoaderData();

  return (
    <>
      <Navbar />
      <section className="bg-gray-950 text-white py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <span className="inline-block bg-violet-600/10 text-violet-400 text-sm font-medium px-4 py-1.5 rounded-full border border-violet-500/20 mb-6">
            New Season Arrivals
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            Welcome to
            <span className="text-violet-500"> SkyMart</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Discover premium products at unbeatable prices. Shop smarter,
            faster, and easier.
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-9 bg-violet-600 px-8 py-3.5 rounded-lg hover:bg-violet-700 transition-colors font-semibold shadow-lg shadow-violet-600/20"
          >
            Shop Now
            <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </section>

      <section className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl text-white font-bold">Featured Products</h2>
            <p className="text-gray-500 mt-3">Handpicked items just for you</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-gray-950 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl text-center text-white mb-14 font-bold">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900 border border-white/5 p-8 rounded-xl hover:border-violet-500/30 transition-colors">
              <div className="bg-violet-600/10 w-12 h-12 rounded-lg flex items-center justify-center mb-5">
                <FaTruck className="text-violet-400 text-xl" />
              </div>
              <h3 className="text-2xl text-white mb-3 font-semibold">Fast Delivery</h3>
              <p className="text-gray-400 leading-relaxed">
                Get your products delivered quickly and safely.
              </p>
            </div>

            <div className="bg-gray-900 border border-white/5 p-8 rounded-xl hover:border-violet-500/30 transition-colors">
              <div className="bg-violet-600/10 w-12 h-12 rounded-lg flex items-center justify-center mb-5">
                <FaShieldAlt className="text-violet-400 text-xl" />
              </div>
              <h3 className="text-2xl text-white mb-3 font-semibold">Secure Payment</h3>
              <p className="text-gray-400 leading-relaxed">
                100% secure and trusted payment methods.
              </p>
            </div>

            <div className="bg-gray-900 border border-white/5 p-8 rounded-xl hover:border-violet-500/30 transition-colors">
              <div className="bg-violet-600/10 w-12 h-12 rounded-lg flex items-center justify-center mb-5">
                <FaMedal className="text-violet-400 text-xl" />
              </div>
              <h3 className="text-2xl text-white mb-3 font-semibold">Best Quality</h3>
              <p className="text-gray-400 leading-relaxed">
                Carefully selected premium quality products.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-r from-violet-700 to-violet-600 py-16 text-center">
        <h2 className="text-4xl text-white font-bold">
          Ready to Start Shopping?
        </h2>
        <p className="text-violet-200 mt-3">Explore our full catalog today.</p>

        <Link
          to="/shop"
          className="inline-flex items-center gap-2 mt-8 bg-white text-violet-700 px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Explore Products
          <FaArrowRight className="text-sm" />
        </Link>
      </section>

      <Footer />
    </>
  );
};

export default Home;