import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ mode: "onSubmit" });

  const onSubmit = (data) => {
    const stored = JSON.parse(localStorage.getItem("skymart_user") || "null");

    if (!stored || stored.email !== data.email) {
      setError("email", { message: "No account found with this email" });
      return;
    }

    if (data.password.length < 6) {
      setError("password", { message: "Incorrect password" });
      return;
    }

    localStorage.setItem( "skymart_user", JSON.stringify({ ...stored, email: data.email }),
    );

    alert("Login Successful!");
    navigate("/home");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-950 px-4">
      <div className="w-full max-w-[400px]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            Welcome back to <span className="text-violet-500">SkyMart</span>
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Login to continue shopping.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-gray-900 border border-white/10 p-8 rounded-2xl shadow-xl"
        >
          <div className="relative mb-1">
            <FaEnvelope className="absolute left-3 top-3.5 text-gray-500" />
            <input
              type="email"
              placeholder="Email"
              className="w-full pl-10 p-3 rounded-lg bg-gray-800 text-white outline-none border border-transparent focus:border-violet-500 transition-colors"
              {...register("email", { required: "Email is required" })}
            />
          </div>
          <p className="text-red-400 text-xs mb-3 min-h-[1rem]">
            {errors.email?.message}
          </p>

          <div className="relative mb-1">
            <FaLock className="absolute left-3 top-3.5 text-gray-500" />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 p-3 rounded-lg bg-gray-800 text-white outline-none border border-transparent focus:border-violet-500 transition-colors"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
          </div>
          <p className="text-red-400 text-xs mb-5 min-h-[1rem]">
            {errors.password?.message}
          </p>

          <button className="w-full bg-violet-600 hover:bg-violet-700 transition-colors py-3 rounded-lg text-white font-semibold shadow-lg shadow-violet-600/20">
            Login
          </button>

          <p className="text-gray-500 mt-6 text-center text-sm">
            Don't have an account?
            <Link
              to="/register"
              className="text-violet-400 ml-1.5 font-medium hover:text-violet-300"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
