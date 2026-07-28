import { useLoaderData } from "react-router-dom";
import { useState } from "react";
import { FaSearch, FaFilter } from "react-icons/fa";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

const Shop = () => {
  const products = useLoaderData();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <section className="bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-white">Shop</h1>
            <p className="text-gray-500 mt-2">
              Browse our full collection of products
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <div className="relative flex-1">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search Products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-lg bg-gray-900 border border-white/10 text-white placeholder-gray-500 outline-none focus:border-violet-500 transition-colors"
              />
            </div>

            <div className="relative sm:w-64">
              <FaFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-lg bg-gray-900 border border-white/10 text-white outline-none focus:border-violet-500 transition-colors appearance-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="men's clothing">Men's Clothing</option>
                <option value="women's clothing">Women's Clothing</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewelry</option>
              </select>
            </div>
          </div>
          <p className="text-gray-500 text-sm mb-6">
            {filteredProducts.length} product
            {filteredProducts.length !== 1 && "s"} found
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-gray-500 text-lg">
                No products match your search.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Shop;
