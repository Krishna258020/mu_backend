import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Phone, Lock } from "lucide-react";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useToast } from "../hooks/use-toast";
import { validatePhoneNumber, validatePassword } from "../utils/helpers";
import { login } from "../services/auth.service";

const LoginScreen = () => {
  const navigate = useNavigate(); // ✅ FIXED
  const { toast } = useToast();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhoneNumber(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!validatePassword(formData.password)) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      const res = await login(formData.phone, formData.password);

      // ✅ Persist session
      localStorage.setItem("authToken", res.token);
      localStorage.setItem("userData", JSON.stringify(res.user));

      toast({
        title: "Login Successful",
        description: `Welcome back, ${res.user.name}`,
      });

      navigate("/home", { replace: true });
    } catch (error) {
      toast({
        title: "Login Failed",
        description: error.message || "Invalid phone or password",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-orange-50 flex flex-col">
      {/* Header */}
      <div className="pt-12 pb-8 px-6 text-center">
        <div className="w-28 h-28 mx-auto bg-emerald-500 rounded-full flex items-center justify-center shadow-lg mb-4">
          <div className="relative w-20 h-20">
            <div className="absolute top-1 right-2 w-10 h-10 bg-orange-500 rounded-full" />
            <svg viewBox="0 0 100 100" className="w-full h-full fill-white">
              <ellipse cx="30" cy="45" rx="18" ry="15" />
              <ellipse cx="55" cy="50" rx="22" ry="18" />
              <path d="M20 35 Q15 20 10 25 Q5 30 12 32 Z" />
              <path d="M40 35 Q45 20 50 25 Q55 30 48 32 Z" />
              <path d="M75 50 Q85 45 90 52 Q92 58 85 58 Z" />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
        <p className="text-gray-600">Login to continue to Mukshi</p>
      </div>

      {/* Form */}
      <div className="flex-1 bg-white rounded-t-[2rem] shadow-2xl px-6 py-8">
        <form
          onSubmit={handleLogin}
          autoComplete="off"
          className="max-w-md mx-auto space-y-6"
        >
          {/* Phone */}
          <div className="space-y-2">
            <Label>Phone Number</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                maxLength={10}
                autoComplete="off"
                placeholder="Enter phone number"
                className={`pl-11 h-12 border-2 rounded-xl ${
                  errors.phone ? "border-red-500" : "border-gray-200"
                }`}
              />
            </div>
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label>Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                placeholder="Enter password"
                className={`pl-11 pr-11 h-12 border-2 rounded-xl ${
                  errors.password ? "border-red-500" : "border-gray-200"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl"
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

          <p className="text-center text-gray-600">
            Don’t have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-orange-500 font-semibold"
            >
              Register
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
