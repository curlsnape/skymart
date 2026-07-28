import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-gray-900 border border-white/5 rounded-xl shadow hover:shadow-xl hover:border-violet-500/30 duration-300 overflow-hidden group">
      <div className="bg-white p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-48 w-full object-contain group-hover:scale-105 duration-300"
        />
      </div>

      <div className="p-5">
        <p className="text-violet-400 text-xs font-medium uppercase tracking-wide mb-2">
          {product.category}
        </p>

        <h2 className="font-semibold text-white h-12 overflow-hidden text-sm leading-snug">
          {product.title}
        </h2>

        <p className="text-yellow-500 mt-3 flex items-center gap-1.5 text-sm">
          <FaStar />
          {product.rating.rate}
          <span className="text-gray-500">({product.rating.count})</span>
        </p>

        <h3 className="text-2xl font-bold text-violet-400 mt-3">
          ${product.price.toFixed(2)}
        </h3>

        <Link
          to={`/shop/${product.id}`}
          className="block text-center bg-violet-600 text-white mt-5 py-2.5 rounded-lg hover:bg-violet-700 transition-colors font-medium"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
