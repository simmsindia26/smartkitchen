import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiEye,
  FiEyeOff,
  FiMail,
  FiLock,
  FiUser,
  FiPhone,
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
    <div className="min-h-screen flex items-center justify-center bg-[#F8F6F1] px-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-xl p-10">
        <h2
          className="text-4xl font-bold text-center"
          style={{ fontFamily: "Playfair Display" }}
        >
          Create Account
        </h2>

        <p className="text-center text-gray-500 mt-3">
          Join Beyond Waste today.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 mt-8"
        >
          {/* Name */}
          <div>
           <label className="font-medium">
  First Name
</label>

<div className="relative mt-2">
  <FiUser className="absolute left-4 top-4" />

  <input
    {...register("firstName")}
    className="w-full rounded-xl border py-3 pl-12 pr-4"
    placeholder="First Name"
  />
</div>

<p className="mt-1 text-sm text-red-500">
  {errors.firstName?.message}
</p>
          </div>
          <div>
  <label className="font-medium">
    Last Name
  </label>

  <div className="relative mt-2">
    <FiUser className="absolute left-4 top-4" />

    <input
      {...register("lastName")}
      className="w-full rounded-xl border py-3 pl-12 pr-4"
      placeholder="Last Name"
    />
  </div>

  <p className="mt-1 text-sm text-red-500">
    {errors.lastName?.message}
  </p>
</div>

          {/* Email */}
          <div>
            <label className="font-medium">Email</label>

            <div className="relative mt-2">
              <FiMail className="absolute left-4 top-4" />

              <input
                {...register("email")}
                className="w-full border rounded-xl py-3 pl-12 pr-4"
                placeholder="Email Address"
              />
            </div>

            <p className="text-red-500 text-sm mt-1">
              {errors.email?.message}
            </p>
          </div>

          {/* Phone */}
          <div>
            <label className="font-medium">Phone</label>

            <div className="relative mt-2">
              <FiPhone className="absolute left-4 top-4" />

              <input
                {...register("phone")}
                className="w-full border rounded-xl py-3 pl-12 pr-4"
                placeholder="Phone Number"
              />
            </div>

            <p className="text-red-500 text-sm mt-1">
              {errors.phone?.message}
            </p>
          </div>

          {/* Password */}
          <div>
            <label className="font-medium">Password</label>

            <div className="relative mt-2">
              <FiLock className="absolute left-4 top-4" />

              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                className="w-full border rounded-xl py-3 pl-12 pr-12"
                placeholder="Password"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <p className="text-red-500 text-sm mt-1">
              {errors.password?.message}
            </p>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="font-medium">
              Confirm Password
            </label>

            <div className="relative mt-2">
              <FiLock className="absolute left-4 top-4" />

              <input
                type={
                  showConfirmPassword ? "text" : "password"
                }
                {...register("confirmPassword")}
                className="w-full border rounded-xl py-3 pl-12 pr-12"
                placeholder="Confirm Password"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                className="absolute right-4 top-4"
              >
                {showConfirmPassword ? (
                  <FiEyeOff />
                ) : (
                  <FiEye />
                )}
              </button>
            </div>

            <p className="text-red-500 text-sm mt-1">
              {errors.confirmPassword?.message}
            </p>
          </div>

          <button
            disabled={isSubmitting}
            className="w-full bg-[#315C43] hover:bg-[#274835] text-white rounded-xl py-3 font-semibold transition"
          >
            {isSubmitting
              ? "Creating Account..."
              : "Create Account"}
          </button>
        </form>

        <p className="text-center mt-8">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#315C43] font-semibold"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;