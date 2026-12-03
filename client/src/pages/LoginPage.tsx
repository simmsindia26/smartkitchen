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
  FiShield,
  FiCheckCircle,
} from "react-icons/fi";
import toast from "react-hot-toast";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import GoogleAuthButton from "../components/auth/GoogleAuthButton";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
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
      await login(response.data.data.token);
      toast.success("Welcome back!");
      navigate("/");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0D0E] text-white py-12 sm:py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center selection:bg-[#E59819] selection:text-black">
      <div className="w-full max-w-5xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left Brand Showcase Panel */}
        <div className="relative hidden lg:flex lg:col-span-5 flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-[#141A16] via-[#0E1210] to-[#0A0C0E] p-10 xl:p-12 shadow-2xl overflow-hidden">
          {/* Ambient Decorative Glows */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#1E352B]/50 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#E59819]/15 blur-3xl" />

          {/* Brand Header */}
          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-1 ring-1 ring-white/30 shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-transform group-hover:scale-105">
                <img src="/logo.png" alt="Smart Kitchen" className="h-full w-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-tight text-white leading-none">
                  Smart<span className="text-[#E59819]">Kitchen</span>
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gray-400 mt-1">
                  Culinary Technology
                </span>
              </div>
            </Link>

            {/* Main Hook */}
            <div className="mt-12">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2E4F41] bg-[#1E352B]/40 px-3.5 py-1 text-xs font-semibold text-[#8FD8B3] uppercase tracking-wider">
                <span>✦</span> Welcome Back
              </span>

              <h1 className="mt-5 font-serif text-4xl xl:text-5xl font-bold leading-[1.15] text-white">
                A smarter way to <br />
                cook and <span className="text-[#E59819]">create</span>.
              </h1>

              <p className="mt-5 text-sm leading-relaxed text-[#9CA3AF]">
                Sign in to manage your smart appliances, track cookware orders, access recipes, and view warranty services.
              </p>

              {/* Perks */}
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3.5 backdrop-blur-md">
                  <FiCheckCircle className="h-5 w-5 text-[#8FD8B3] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wide">
                      Seamless Order & Warranty Tracking
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Track deliveries and download appliance warranty guides with one click.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3.5 backdrop-blur-md">
                  <FiShield className="h-5 w-5 text-[#E59819] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wide">
                      Chef Member Exclusives
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Earn member discounts and early access to new cookware releases.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Quote */}
          <div className="relative z-10 border-t border-white/[0.08] pt-6 mt-8">
            <p className="text-xs italic leading-relaxed text-gray-400">
              “Precision cooking made effortless with smart kitchen technology.”
            </p>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="rounded-3xl border border-white/10 bg-[#13151A]/90 backdrop-blur-2xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
            {/* Header */}
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E59819]">
                Account Access
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-white">
                Sign in to Smart Kitchen
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#9CA3AF]">
                Manage your cookware orders, smart appliances, recipe manuals, and wishlist.
              </p>
            </div>

            {/* Google OAuth Button */}
            <div className="space-y-4">
              <GoogleAuthButton mode="login" text="signin_with" label="Continue with Google" />

              {/* Divider */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-[#13151A] px-3 text-gray-400 font-semibold tracking-wider">
                    Or continue with email
                  </span>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              {/* Email Address */}
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                  Email Address
                </label>
                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    id="email"
                    {...register("email")}
                    type="email"
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-white/[0.04] py-3 pl-10 pr-3 text-sm text-white placeholder-gray-500 transition-all focus:border-[#2E4F41] focus:bg-white/[0.08] focus:outline-none focus:ring-1 focus:ring-[#2E4F41] ${
                      errors.email ? "border-red-400" : "border-white/15"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-gray-300">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-medium text-[#E59819] hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    placeholder="Enter your password"
                    className={`w-full rounded-xl border bg-white/[0.04] py-3 pl-10 pr-10 text-sm text-white placeholder-gray-500 transition-all focus:border-[#2E4F41] focus:bg-white/[0.08] focus:outline-none focus:ring-1 focus:ring-[#2E4F41] ${
                      errors.password ? "border-red-400" : "border-white/15"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E352B] border border-[#2E4F41] py-3.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(30,53,43,0.5)] transition-all duration-200 hover:bg-[#254235] hover:shadow-[0_0_25px_rgba(30,53,43,0.8)] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* Register Link */}
            <div className="mt-7 border-t border-white/[0.08] pt-6 text-center">
              <p className="text-xs sm:text-sm text-gray-400">
                Don't have an account?{" "}
                <Link to="/register" className="font-semibold text-[#E59819] hover:underline ml-1">
                  Create an account
                </Link>
              </p>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
            <FiShield className="h-3.5 w-3.5 text-[#8FD8B3]" />
            <span>Secure 256-bit encrypted authentication.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
