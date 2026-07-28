import { Link, useRouteError } from "react-router-dom";
import { FaHome, FaExclamationTriangle } from "react-icons/fa";

const Error = () => {
  const error = useRouteError();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-950 px-6 text-center">
      <div className="bg-red-500/10 w-20 h-20 rounded-full flex items-center justify-center mb-6">
        <FaExclamationTriangle className="text-4xl text-red-500" />
      </div>

      <h1 className="text-7xl font-bold text-white">Oops!</h1>

      <p className="text-xl mt-5 text-gray-400 max-w-md">
        {error?.statusText || error?.message || "Something went wrong."}
      </p>

      <Link
        to="/home"
        className="inline-flex items-center gap-2 mt-9 bg-violet-600 hover:bg-violet-700 transition-colors px-6 py-3 rounded-lg text-white font-semibold shadow-lg shadow-violet-600/20"
      >
        <FaHome />
        Go Home
      </Link>
    </div>
  );
};

export default Error;
