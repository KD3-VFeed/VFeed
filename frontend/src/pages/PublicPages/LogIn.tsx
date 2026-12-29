
import { useState } from "react";
import { X } from "lucide-react";
import Register from "./Register";

function Login({ onClose }: { onClose: () => void }) {

  const [isRegister, setIsRegister] = useState(false);

  return (
    <>
      {isRegister ? (
        <Register
          onClose={onClose}
          onLogin={() => setIsRegister(false)}
        />
      ) : (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">

          <div className="relative bg-[#F7F4EA] w-full max-w-md rounded-2xl p-6 sm:p-8 shadow-2xl">

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-gray-600 hover:text-[#103D35] transition"
            >
              <X size={24} />
            </button>

            {/* Heading */}
            <h2 className="text-3xl font-semibold text-[#103D35]">
              Login
            </h2>

            <p className="text-gray-600 text-sm mt-8 mb-4">
              Enter your email and password to continue
            </p>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-[#103D35] mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white border border-[#D5D0C3] rounded-lg px-4 py-3 outline-none focus:border-[#103D35] transition"
              />
            </div>

            {/* Password Input */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-[#103D35] mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full bg-white border border-[#D5D0C3] rounded-lg px-4 py-3 outline-none focus:border-[#103D35] transition"
              />
            </div>

            {/* Forgot Password */}
            <div className="text-right mt-3">
              <button className="text-sm text-[#103D35] hover:underline">
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <button className="w-full bg-[#103D35] text-white py-3 rounded-lg mt-5 font-semibold hover:bg-[#24594F] transition">
              Login
            </button>

            {/* Create Account */}
            <div className="border-t border-[#D5D0C3] mt-8 pt-6 text-center">
              <p className="text-gray-600 text-sm">
                New to VFeed?
                <button
                  onClick={() => setIsRegister(true)}
                  className="text-[#103D35] font-semibold ml-1 hover:underline"
                >
                  Create account
                </button>
              </p>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default Login;
