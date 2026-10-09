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
  FiSun,
  FiUser,
} from "react-icons/fi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import api from "../services/api";

const schema = z
  .object({
    firstName: z.string().min(2, "First name is required"),
    lastName: z.string().min(2, "Last name is required"),
    email: z.string().email("Invalid email"),
    phone: z.string().min(10, "Phone number is required"),
    password: z.string().min(6, "Minimum 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof schema>;

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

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

      localStorage.setItem(
        "token",
        response.data.data.token
      );

      toast.success("Account created successfully");

      navigate("/");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#294536] lg:grid lg:grid-cols-2">
      {/* Left Brand Panel */}
      <div className="relative hidden overflow-hidden bg-[#294536] lg:flex">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#6C7E32]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-[#C6A548]/10 blur-3xl" />

        <div className="relative z-10 flex w-full flex-col justify-between p-14 xl:p-20">
          {/* Brand */}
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

          {/* Main Content */}
          <div className="max-w-xl py-16">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C6A548]/30 bg-[#C6A548]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E4D59B]">
              <FiSun className="h-3.5 w-3.5" />
              Begin Your Journey
            </span>

            <h1
              className="text-5xl font-semibold leading-[1.08] text-white xl:text-6xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Make wellness
              <br />
              part of your everyday.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#DDE6D9] xl:text-lg">
              Create your WellDigit account and explore natural wellness
              essentials inspired by Ayurveda and thoughtful living.
            </p>

            {/* Benefits */}
            <div className="mt-10 space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#C6A548]">
                  <FiSun className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Inspired by Ayurveda
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-white/55">
                    Discover products rooted in natural wellness traditions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#C6A548]">
                  <FiShield className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Thoughtful Choices
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-white/55">
                    A more conscious approach to everyday wellbeing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-white/10 pt-6">
            <p className="max-w-lg text-sm italic leading-6 text-white/55">
              “Wellness is the collection of small, conscious choices we
              make every day.”
            </p>
          </div>
        </div>
      </div>

      {/* Right Registration Panel */}
      <div className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-8 lg:min-h-0 lg:px-12 xl:px-20">
        <div className="w-full max-w-lg">
          {/* Mobile Brand */}
          <div className="mb-9 text-center lg:hidden">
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
              Join WellDigit
            </span>

            <h2
              className="mt-3 text-4xl font-semibold text-[#294536] md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Create Your Account
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#737A70]">
              Join our wellness community and discover a more natural way to
              shop and live well.
            </p>
          </div>

          {/* Registration Card */}
          <div className="mt-8 rounded-2xl border border-[#E4E2D5] bg-white p-6 shadow-[0_15px_45px_rgba(41,69,54,0.06)] sm:p-8">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5"
              noValidate
            >
              {/* First + Last Name */}
              <div className="grid gap-5 sm:grid-cols-2">
                {/* First Name */}
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                  >
                    First Name
                  </label>

                  <div className="relative">
                    <FiUser className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#858B7E]" />

                    <input
                      id="firstName"
                      {...register("firstName")}
                      type="text"
                      placeholder="First name"
                      className={`w-full rounded-xl border bg-[#FFFDF5] py-3.5 pl-11 pr-4 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                        errors.firstName
                          ? "border-red-400 focus:ring-2 focus:ring-red-100"
                          : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                      }`}
                    />
                  </div>

                  {errors.firstName && (
                    <p className="mt-1.5 text-xs text-red-500">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                  >
                    Last Name
                  </label>

                  <div className="relative">
                    <FiUser className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#858B7E]" />

                    <input
                      id="lastName"
                      {...register("lastName")}
                      type="text"
                      placeholder="Last name"
                      className={`w-full rounded-xl border bg-[#FFFDF5] py-3.5 pl-11 pr-4 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                        errors.lastName
                          ? "border-red-400 focus:ring-2 focus:ring-red-100"
                          : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                      }`}
                    />
                  </div>

                  {errors.lastName && (
                    <p className="mt-1.5 text-xs text-red-500">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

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
                    {...register("email")}
                    type="email"
                    placeholder="you@example.com"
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

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                >
                  Phone Number
                </label>

                <div className="relative">
                  <FiPhone className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#858B7E]" />

                  <input
                    id="phone"
                    {...register("phone")}
                    type="tel"
                    placeholder="+91 98765 43210"
                    className={`w-full rounded-xl border bg-[#FFFDF5] py-3.5 pl-11 pr-4 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                      errors.phone
                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                    }`}
                  />
                </div>

                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                >
                  Password
                </label>

                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#858B7E]" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    placeholder="Minimum 6 characters"
                    className={`w-full rounded-xl border bg-[#FFFDF5] py-3.5 pl-11 pr-12 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                      errors.password
                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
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

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#5E665C]"
                >
                  Confirm Password
                </label>

                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#858B7E]" />

                  <input
                    id="confirmPassword"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    {...register("confirmPassword")}
                    placeholder="Repeat your password"
                    className={`w-full rounded-xl border bg-[#FFFDF5] py-3.5 pl-11 pr-12 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69D] ${
                      errors.confirmPassword
                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-[#E4E2D5] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#DCE4C8]"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        (prev) => !prev
                      )
                    }
                    className="absolute right-3.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#858B7E] transition hover:bg-[#F5F8EA] hover:text-[#294536]"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <FiEyeOff className="h-4.5 w-4.5" />
                    ) : (
                      <FiEye className="h-4.5 w-4.5" />
                    )}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#294536] py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1F372A] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>

            {/* Login */}
            <div className="mt-7 border-t border-[#E8E7DC] pt-6 text-center">
              <p className="text-sm text-[#737A70]">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-[#6C7E32] transition hover:text-[#294536]"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          {/* Trust Message */}
          <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-[#858B7E]">
            <FiShield className="h-3.5 w-3.5 text-[#6C7E32]" />
            <span>Your information is kept private and secure.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
