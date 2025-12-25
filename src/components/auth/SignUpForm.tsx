"use client";
import React, { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import Image from "next/image";

interface AuthProps {
  onClose: () => void;
  onSwitch: () => void;
}

const SignUpForm = ({ onClose, onSwitch }: AuthProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#333333]/20 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-[500px] rounded-[32px] p-8 md:p-12 relative shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-[32px] font-bold text-[#1A1A1A]">
            Create Account
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <X size={24} />
          </button>
        </div>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label className="text-[13px] font-medium text-gray-500">
              Name and Surname
            </label>
            <input
              type="text"
              placeholder="Enter your name and surname"
              className="w-full px-4 py-3 placeholder-[#333333] opacity-100 rounded-lg border border-gray-200 focus:outline-none focus:border-orange-500 transition-colors text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[13px] font-medium text-gray-500">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full px-4 py-3 placeholder-[#333333] rounded-lg border border-gray-200 focus:outline-none focus:border-orange-500 transition-colors text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[13px] font-medium text-gray-500">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full px-4 py-3 placeholder-[#333333] rounded-lg border border-gray-200 focus:outline-none focus:border-orange-500 transition-colors text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 py-1">
            <input
              type="checkbox"
              id="terms"
              className="accent-orange-500 w-4 h-4 cursor-pointer"
            />
            <label
              htmlFor="terms"
              className="text-[12px] text-gray-500 cursor-pointer"
            >
              I agree with{" "}
              <span className="text-orange-500 underline">Terms</span> and{" "}
              <span className="text-orange-500 underline">Privacy</span>
            </label>
          </div>

          <button className="w-full bg-[#FF8C00] hover:bg-orange-600 text-white font-bold py-4 rounded-full transition-all shadow-lg active:scale-[0.98]">
            Sign Up
          </button>

          <div className="relative flex items-center justify-center py-1">
            <div className="border-t border-gray-200 w-full"></div>
            <span className="bg-white px-4 text-xs text-gray-400 absolute">
              or
            </span>
          </div>

          <button className="w-full border border-gray-200 py-3 rounded-full flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors">
            <Image
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              width={20}
              height={20}
            />
            <span className="text-sm font-medium text-gray-600">
              Sign Up with Google
            </span>
          </button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-600">
          Already have an account?{" "}
          <button
            onClick={onSwitch}
            className="text-[#FF8C00] font-bold hover:underline"
          >
            Log In
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignUpForm;
