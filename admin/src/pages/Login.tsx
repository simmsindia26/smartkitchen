import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Leaf } from "lucide-react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import api from "../services/api";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof schema>;

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(schema),
  });

const onSubmit = async (data: LoginForm) => {
  try {
    const res = await api.post("/auth/login", data);

    console.log("Login Response:", res.data);

    const { token, user } = res.data.data;

    localStorage.setItem("adminToken", token);
    localStorage.setItem("adminUser", JSON.stringify(user));

    console.log("Stored Token:", localStorage.getItem("adminToken"));

    toast.success("Login successful");

    navigate("/dashboard");
  } catch (error: any) {
    toast.error(
      error.response?.data?.message || "Invalid credentials"
    );
  }
};

  return (
    <div className="flex min-h-screen">

      {/* Left */}

      <div className="hidden w-1/2 bg-[#0F172A] lg:flex">

        <div className="m-auto max-w-lg px-12 text-white">

          <div className="mb-10 flex items-center gap-4">

            <div className="rounded-2xl bg-emerald-500 p-4">
              <Leaf size={32} />
            </div>

            <div>

              <h1 className="text-3xl font-bold">
                Beyond Waste
              </h1>

              <p className="text-slate-300">
                Admin Dashboard
              </p>

            </div>

          </div>

          <h2 className="text-5xl font-bold leading-tight">
            Welcome Back.
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-300">
            Manage products, orders, customers,
            blogs, events, festivals and analytics
            from one powerful dashboard.
          </p>

        </div>

      </div>

      {/* Right */}

      <div className="flex flex-1 items-center justify-center bg-slate-100 px-6">

        <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-xl">

          <div className="mb-10 text-center">

            <h2 className="text-4xl font-bold">
              Admin Login
            </h2>

            <p className="mt-3 text-gray-500">
              Sign in to continue
            </p>

          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >

            <div>

              <label className="mb-2 block font-medium">
                Email
              </label>

              <input
                type="email"
                {...register("email")}
                placeholder="admin@example.com"
                className="h-12 w-full rounded-xl border px-4 outline-none transition focus:border-emerald-500"
              />

              {errors.email && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  placeholder="********"
                  className="h-12 w-full rounded-xl border px-4 pr-12 outline-none transition focus:border-emerald-500"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-3"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>

              </div>

              {errors.password && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}

            </div>

            <button
              disabled={isSubmitting}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
            >
              {isSubmitting && (
                <Loader2
                  size={18}
                  className="animate-spin"
                />
              )}

              {isSubmitting
                ? "Signing In..."
                : "Sign In"}
            </button>

          </form>

          <div className="mt-8 text-center text-sm text-gray-500">
            Forgot your password?{" "}
            <Link
              to="/forgot-password"
              className="font-semibold text-emerald-600"
            >
              Reset Password
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;