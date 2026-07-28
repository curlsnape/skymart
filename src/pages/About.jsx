import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  FaBullseye,
  FaShoppingCart,
  FaSearch,
  FaMobileAlt,
  FaReact,
  FaRoute,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const About = () => {
  return (
    <>
      <Navbar />

      <section className="bg-gray-950 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <span className="inline-block bg-violet-600/10 text-violet-400 text-sm font-medium px-4 py-1.5 rounded-full border border-violet-500/20 mb-5">
              About Us
            </span>
            <h1 className="text-5xl font-bold text-white">About SkyMart</h1>

            <p className="text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">
              SkyMart is a modern e-commerce application built with React, React
              Router, Tailwind CSS and the FakeStore API. It demonstrates
              responsive design, reusable components, and dynamic data rendering.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900 border border-white/5 rounded-xl p-8 hover:border-violet-500/30 transition-colors">
              <div className="bg-violet-600/10 w-14 h-14 rounded-lg flex items-center justify-center mb-5">
                <FaBullseye className="text-2xl text-violet-400" />
              </div>
              <h2 className="text-2xl font-bold mb-3 text-white">Our Mission</h2>
              <p className="text-gray-400 leading-relaxed">
                To provide a clean, fast and user-friendly online shopping
                experience.
              </p>
            </div>

            <div className="bg-gray-900 border border-white/5 rounded-xl p-8 hover:border-violet-500/30 transition-colors">
              <div className="bg-violet-600/10 w-14 h-14 rounded-lg flex items-center justify-center mb-5">
                <FaShoppingCart className="text-2xl text-violet-400" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-white">Features</h2>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-300">
                  <FaSearch className="text-violet-400" />
                  Search Products
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <FaShoppingCart className="text-violet-400" />
                  FakeStore API
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <FaRoute className="text-violet-400" />
                  React Router Data Routing
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <FaMobileAlt className="text-violet-400" />
                  Responsive Design
                </li>
              </ul>
            </div>

            <div className="bg-gray-900 border border-white/5 rounded-xl p-8 hover:border-violet-500/30 transition-colors">
              <div className="bg-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-5">
                <FaReact className="text-2xl text-cyan-400" />
              </div>
              <h2 className="text-2xl font-bold mb-4 text-white">Tech Stack</h2>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-300">
                  <FaReact className="text-cyan-400" />
                  React
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <FaRoute className="text-violet-400" />
                  React Router
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <SiTailwindcss className="text-sky-400" />
                  Tailwind CSS
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <FaShoppingCart className="text-green-400" />
                  FakeStore API
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-20 text-center border-t border-white/10 pt-16">
            <h2 className="text-3xl font-bold text-white">
              Thank you for visiting SkyMart!
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto leading-relaxed">
              This project was built as part of a React mini hackathon to
              demonstrate component-based architecture, API integration and
              modern routing.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;