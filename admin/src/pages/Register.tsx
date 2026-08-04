import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  Phone,
} from "lucide-react";
import { toast } from "sonner";

import api from "../services/api";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const register = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!form.firstName.trim()) {
      return toast.error("First name is required.");
    }

    if (!form.email.trim()) {
      return toast.error("Email is required.");
    }

    if (form.password.length < 6) {
      return toast.error(
        "Password must be at least 6 characters."
      );
    }

    if (form.password !== form.confirmPassword) {
      return toast.error("Passwords do not match.");
    }

    try {
      setLoading(true);

     const res = await api.post("/auth/register", {
  firstName: form.firstName,
  lastName: form.lastName,
  email: form.email,
  phone: form.phone,
  password: form.password,
});

console.log("REGISTER RESPONSE:", res.data);

      const { token, user } = res.data.data;

localStorage.setItem("adminToken", token);
localStorage.setItem("adminUser", JSON.stringify(user));
      toast.success("Registration successful.");

      navigate("/");
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">
            Create Admin Account
          </h1>

          <p className="mt-2 text-slate-500">
            Register a new administrator.
          </p>
        </div>

        <form
          onSubmit={register}
          className="space-y-5"
        >
          <div>
            <label className="mb-2 block font-medium">
              First Name
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="John"
                className="h-12 w-full rounded-xl border pl-11 pr-4 focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Last Name
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Doe"
                className="h-12 w-full rounded-xl border pl-11 pr-4 focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="admin@example.com"
                className="h-12 w-full rounded-xl border pl-11 pr-4 focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Phone Number
            </label>

            <div className="relative">
              <Phone
                size={18}
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 9876543210"
                className="h-12 w-full rounded-xl border pl-11 pr-4 focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="********"
                className="h-12 w-full rounded-xl border pl-11 pr-12 focus:border-black focus:outline-none"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-4 top-4 text-slate-500"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Confirm Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-4 text-slate-400"
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="********"
                className="h-12 w-full rounded-xl border pl-11 pr-4 focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-black py-3 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Creating Account..."
              : "Register"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-blue-600 hover:underline"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;