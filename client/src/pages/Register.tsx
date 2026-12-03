import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowRight,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiPhone,
  FiShield,
  FiUser,
  FiCheckCircle,
} from "react-icons/fi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import GoogleAuthButton from "../components/auth/GoogleAuthButton";

const schema = z
  .object({
    firstName: z.string().min(2, "First name is required"),
    lastName: z.string().min(2, "Last name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Valid phone number is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof schema>;

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      const response = await api.post("/auth/register", {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: data.password,
      });

      const token = response.data?.data?.token || response.data?.token;
      if (token) {
        await login(token);
      }
      toast.success("Account created successfully!");
      navigate("/");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0D0E] text-white py-10 sm:py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center selection:bg-[#E59819] selection:text-black">
      <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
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
                <span>✦</span> Begin Your Culinary Journey
              </span>

              <h1 className="mt-5 font-serif text-4xl xl:text-5xl font-bold leading-[1.15] text-white">
                Make smart cooking <br />
                part of your <br />
                <span className="text-[#E59819]">everyday</span>.
              </h1>

              <p className="mt-5 text-sm leading-relaxed text-[#9CA3AF]">
                Create your Smart Kitchen account and discover chef-grade appliances, intelligent gadgets, and precision cookware.
              </p>

              {/* Value Propositions */}
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3.5 backdrop-blur-md">
                  <FiCheckCircle className="h-5 w-5 text-[#8FD8B3] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wide">
                      Precision Kitchen Engineering
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Intelligent temperature controls, smart timers, and rapid induction technology.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3.5 backdrop-blur-md">
                  <FiShield className="h-5 w-5 text-[#E59819] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wide">
                      100% Chef-Grade Quality
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Forged from durable tri-ply stainless steel and certified non-toxic materials.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Trust Badge */}
          <div className="relative z-10 border-t border-white/[0.08] pt-6 mt-8">
            <p className="text-xs italic leading-relaxed text-gray-400">
              “Cook with confidence. Elevate daily meals with intelligent culinary gear.”
            </p>
          </div>
        </div>

        {/* Right Registration Form Card */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="rounded-3xl border border-white/10 bg-[#13151A]/90 backdrop-blur-2xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
            {/* Header */}
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E59819]">
                Join Smart Kitchen
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-white">
                Create Your Account
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#9CA3AF]">
                Join our culinary community and discover intelligent ways to cook and live well.
              </p>
            </div>

            {/* Google OAuth Button */}
            <div className="space-y-4">
              <GoogleAuthButton mode="register" text="signup_with" label="Sign up with Google" />

              {/* Divider */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-[#13151A] px-3 text-gray-400 font-semibold tracking-wider">
                    Or register with email
                  </span>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              {/* First & Last Name */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                    First Name
                  </label>
                  <div className="relative">
                    <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      id="firstName"
                      {...register("firstName")}
                      type="text"
                      placeholder="e.g. John"
                      className={`w-full rounded-xl border bg-white/[0.04] py-3 pl-10 pr-3 text-sm text-white placeholder-gray-500 transition-all focus:border-[#2E4F41] focus:bg-white/[0.08] focus:outline-none focus:ring-1 focus:ring-[#2E4F41] ${
                        errors.firstName ? "border-red-400" : "border-white/15"
                      }`}
                    />
                  </div>
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-red-400">{errors.firstName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="lastName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                    Last Name
                  </label>
                  <div className="relative">
                    <FiUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      id="lastName"
                      {...register("lastName")}
                      type="text"
                      placeholder="e.g. Doe"
                      className={`w-full rounded-xl border bg-white/[0.04] py-3 pl-10 pr-3 text-sm text-white placeholder-gray-500 transition-all focus:border-[#2E4F41] focus:bg-white/[0.08] focus:outline-none focus:ring-1 focus:ring-[#2E4F41] ${
                        errors.lastName ? "border-red-400" : "border-white/15"
                      }`}
                    />
                  </div>
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-red-400">{errors.lastName.message}</p>
                  )}
                </div>
              </div>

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

              {/* Phone Number */}
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                  Phone Number
                </label>
                <div className="relative">
                  <FiPhone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    id="phone"
                    {...register("phone")}
                    type="tel"
                    placeholder="+91 98765 43210"
                    className={`w-full rounded-xl border bg-white/[0.04] py-3 pl-10 pr-3 text-sm text-white placeholder-gray-500 transition-all focus:border-[#2E4F41] focus:bg-white/[0.08] focus:outline-none focus:ring-1 focus:ring-[#2E4F41] ${
                      errors.phone ? "border-red-400" : "border-white/15"
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
                )}
              </div>

              {/* Passwords */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="password" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                    Password
                  </label>
                  <div className="relative">
                    <FiLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      {...register("password")}
                      placeholder="Minimum 6 chars"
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

                <div>
                  <label htmlFor="confirmPassword" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-300">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <FiLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      {...register("confirmPassword")}
                      placeholder="Repeat password"
                      className={`w-full rounded-xl border bg-white/[0.04] py-3 pl-10 pr-10 text-sm text-white placeholder-gray-500 transition-all focus:border-[#2E4F41] focus:bg-white/[0.08] focus:outline-none focus:ring-1 focus:ring-[#2E4F41] ${
                        errors.confirmPassword ? "border-red-400" : "border-white/15"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-xs text-red-400">{errors.confirmPassword.message}</p>
                  )}
                </div>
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
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-7 border-t border-white/[0.08] pt-6 text-center">
              <p className="text-xs sm:text-sm text-gray-400">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-[#E59819] hover:underline ml-1">
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
            <FiShield className="h-3.5 w-3.5 text-[#8FD8B3]" />
            <span>Your information is strictly encrypted and protected.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
