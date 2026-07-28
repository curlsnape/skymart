import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = (data) => {
    console.log(data);

    localStorage.setItem(
      "skymart_user",
      JSON.stringify({ name: data.name, email: data.email }),
    );

    alert("Registration Successful!");

    navigate("/login");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-950 px-4">
      <div className="w-full max-w-[400px]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            Create your <span className="text-violet-500">SkyMart</span> account
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Join us and start shopping smarter.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-gray-900 border border-white/10 p-8 rounded-2xl shadow-xl"
        >
          <div className="relative mb-1">
            <FaUser className="absolute left-3 top-3.5 text-gray-500" />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full pl-10 p-3 rounded-lg bg-gray-800 text-white outline-none border border-transparent focus:border-violet-500 transition-colors"
              {...register("name", { required: "Name is required" })}
            />
          </div>
          <p className="text-red-400 text-xs mb-3 min-h-[1rem]">
            {errors.name?.message}
          </p>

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
          <p className="text-red-400 text-xs mb-3 min-h-[1rem]">
            {errors.password?.message}
          </p>

          <div className="relative mb-1">
            <FaLock className="absolute left-3 top-3.5 text-gray-500" />
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full pl-10 p-3 rounded-lg bg-gray-800 text-white outline-none border border-transparent focus:border-violet-500 transition-colors"
              {...register("confirmPassword", {
                required: "Confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
            />
          </div>
          <p className="text-red-400 text-xs mb-5 min-h-[1rem]">
            {errors.confirmPassword?.message}
          </p>

          <button className="w-full bg-violet-600 hover:bg-violet-700 transition-colors py-3 rounded-lg text-white font-semibold shadow-lg shadow-violet-600/20">
            Register
          </button>

          <p className="text-gray-500 mt-6 text-center text-sm">
            Already have an account?
            <Link
              to="/login"
              className="text-violet-400 ml-1.5 font-medium hover:text-violet-300"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
