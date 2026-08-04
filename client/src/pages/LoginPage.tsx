import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiEye, FiEyeOff, FiMail, FiLock } from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const navigate = useNavigate();

   const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      const response = await api.post("/auth/login", data);

    await login(
  response.data.data.token
);

      toast.success("Login Successful");

      navigate("/");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left */}

      <div className="hidden lg:flex bg-[#315C43] text-white p-20 flex-col justify-center">

        <h1
          className="text-6xl font-bold leading-tight"
          style={{
            fontFamily: "Playfair Display",
          }}
        >
          Beyond
          <br />
          Waste
        </h1>

        <p className="mt-8 text-lg leading-8 text-white/80">
          Transforming waste into meaningful gifts
          that protect nature and celebrate
          sustainability.
        </p>

      </div>

      {/* Right */}

      <div className="flex justify-center items-center bg-[#F8F6F1] p-8">

        <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-10">

          <h2
            className="text-4xl font-bold text-center"
            style={{
              fontFamily: "Playfair Display",
            }}
          >
            Welcome Back
          </h2>

          <p className="text-center text-gray-500 mt-3">
            Login to continue shopping.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-10 space-y-6"
          >
            {/* Email */}

            <div>

              <label className="font-medium">
                Email
              </label>

              <div className="relative mt-2">

                <FiMail
                  className="absolute left-4 top-4"
                  size={20}
                />

                <input
                  type="email"
                  placeholder="Enter your email"
                  {...register("email")}
                  className="
                  w-full
                  rounded-xl
                  border
                  pl-12
                  pr-4
                  py-3
                  outline-none
                  focus:border-[#315C43]
                  "
                />

              </div>

              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}

            </div>

            {/* Password */}

            <div>

              <label className="font-medium">
                Password
              </label>

              <div className="relative mt-2">

                <FiLock
                  className="absolute left-4 top-4"
                  size={20}
                />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  {...register("password")}
                  className="
                  w-full
                  rounded-xl
                  border
                  pl-12
                  pr-12
                  py-3
                  outline-none
                  focus:border-[#315C43]
                  "
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="
                  absolute
                  right-4
                  top-4
                  "
                >
                  {showPassword ? (
                    <FiEyeOff />
                  ) : (
                    <FiEye />
                  )}
                </button>

              </div>

              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}

            </div>

            <div className="flex justify-between items-center text-sm">

              <label className="flex gap-2">

                <input type="checkbox" />

                Remember me

              </label>

              <Link
                to="/forgot-password"
                className="text-[#315C43]"
              >
                Forgot Password?
              </Link>

            </div>

            <button
              disabled={isSubmitting}
              className="
              w-full
              bg-[#315C43]
              text-white
              rounded-xl
              py-3
              font-semibold
              hover:bg-[#254A35]
              transition
              "
            >
              {isSubmitting
                ? "Signing In..."
                : "Sign In"}
            </button>

          </form>

          <p className="text-center mt-8">

            Don't have an account?{" "}

            <Link
              to="/register"
              className="text-[#315C43] font-semibold"
            >
              Register
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
};

export default LoginPage;