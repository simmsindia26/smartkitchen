import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FiEye,
  FiEyeOff,
  FiMail,
  FiLock,
  FiArrowRight,
  FiSun,
  FiShield,
} from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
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

      await login(response.data.data.token);

      toast.success("Login Successful");

      navigate("/");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#294536] lg:grid lg:grid-cols-2">
      {/* Left Brand Panel */}
      <div className="relative hidden overflow-hidden bg-[#294536] lg:flex">
        {/* Decorative circles */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#6C7E32]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-[#C6A548]/10 blur-3xl" />

        <div className="relative z-10 flex w-full flex-col justify-between p-14 xl:p-20">
          {/* Logo / Brand */}
          <Link to="/" className="inline-flex w-fit items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A548]/40 bg-[#C6A548]/10 text-[#DCCB88]">
              <FiSun className="h-5 w-5" />
            </div>

            <span
              className="text-2xl font-semibold text-white"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              WellDigit
            </span>
          </Link>

          {/* Main Message */}
          <div className="max-w-xl py-16">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C6A548]/30 bg-[#C6A548]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E4D59B]">
              <FiSun className="h-3.5 w-3.5" />
              Natural Wellness
            </span>

            <h1
              className="text-5xl font-semibold leading-[1.08] text-white xl:text-6xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              A more natural
              <br />
              way to feel well.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#DDE6D9] xl:text-lg">
              Discover thoughtful wellness essentials inspired by Ayurveda,
              nature, and mindful everyday living.
            </p>

            {/* Highlights */}
            <div className="mt-10 grid max-w-md grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <FiSun className="h-5 w-5 text-[#C6A548]" />

                <p className="mt-3 text-sm font-semibold text-white">
                  Ayurvedic Wisdom
                </p>

                <p className="mt-1 text-xs leading-5 text-white/55">
                  Inspired by timeless natural practices.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <FiShield className="h-5 w-5 text-[#C6A548]" />

                <p className="mt-3 text-sm font-semibold text-white">
                  Thoughtful Wellness
                </p>

                <p className="mt-1 text-xs leading-5 text-white/55">
                  Products chosen with intention.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Quote */}
          <div className="border-t border-white/10 pt-6">
            <p className="max-w-lg text-sm italic leading-6 text-white/55">
              “Wellness begins with the little choices we make every day.”
            </p>
          </div>
        </div>
      </div>

      {/* Right Login Panel */}
      <div className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-8 lg:min-h-0 lg:px-12 xl:px-20">
        <div className="w-full max-w-md">
          {/* Mobile Brand */}
          <div className="mb-10 text-center lg:hidden">
            <Link
              to="/"
              className="inline-flex items-center gap-2"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F8EA] text-[#6C7E32]">
                <FiSun className="h-5 w-5" />
              </div>

              <span
                className="text-2xl font-semibold text-[#294536]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                WellDigit
              </span>
            </Link>
          </div>

          {/* Heading */}
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6C7E32]">
              Welcome Back
            </span>

            <h2
              className="mt-3 text-4xl font-semibold text-[#294536] md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Sign in to WellDigit
            </h2>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-[#737A70]">
              Continue your wellness journey and manage your WellDigit
              account.
            </p>
          </div>

          {/* Login Card */}
          <div className="mt-9 rounded-2xl border border-[#E4E2D5] bg-white p-6 shadow-[0_15px_45px_rgba(41,69,54,0.06)] sm:p-8">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
              noValidate
            >
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                >
                  Email Address
                </label>

                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#858B7E]" />

                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className={`w-full rounded-xl border bg-[#FFFDF5] py-3.5 pl-11 pr-4 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                      errors.email
                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                    }`}
                  />
                </div>

                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs font-medium text-[#6C7E32] transition hover:text-[#294536]"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#858B7E]" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    {...register("password")}
                    className={`w-full rounded-xl border bg-[#FFFDF5] py-3.5 pl-11 pr-12 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                      errors.password
                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#858B7E] transition hover:bg-[#F5F8EA] hover:text-[#294536]"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <FiEyeOff className="h-4.5 w-4.5" />
                    ) : (
                      <FiEye className="h-4.5 w-4.5" />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Remember Me */}
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#737A70]">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-[#D5D8CD] accent-[#294536]"
                />
                <span>Remember me</span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#294536] py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1F372A] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing In...
                  </>
                ) : (
                  <>
                    Sign In
                    <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* Register */}
            <div className="mt-7 border-t border-[#E8E7DC] pt-6 text-center">
              <p className="text-sm text-[#737A70]">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-[#6C7E32] transition hover:text-[#294536]"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>

          {/* Trust Message */}
          <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-[#858B7E]">
            <FiShield className="h-3.5 w-3.5 text-[#6C7E32]" />
            <span>Your account information is kept secure.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;