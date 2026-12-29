
import { X } from "lucide-react";

type RegisterProps = {
  onClose: () => void;
  onLogin: () => void;
};

function Register({ onClose, onLogin }: RegisterProps) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4 py-6">
      <div className="relative bg-[#F7F4EA] w-full max-w-md rounded-2xl p-6 sm:p-8 shadow-2xl">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-600 hover:text-[#103D35] transition"
        >
          <X size={24} />
        </button>

        <h2 className="text-3xl font-semibold text-[#103D35]">
          Create Account
        </h2>

        <p className="text-gray-600 text-sm mt-3 mb-6">
          Join VFeed and get your favourite food delivered!
        </p>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-[#103D35] mb-2">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="w-full bg-white border border-[#D5D0C3] rounded-lg px-4 py-3 outline-none focus:border-[#103D35] transition"
          />
        </div>

        {/* Email */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-[#103D35] mb-2">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full bg-white border border-[#D5D0C3] rounded-lg px-4 py-3 outline-none focus:border-[#103D35] transition"
          />
        </div>

        {/* Password */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-[#103D35] mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="Create a password"
            className="w-full bg-white border border-[#D5D0C3] rounded-lg px-4 py-3 outline-none focus:border-[#103D35] transition"
          />
        </div>

        {/* Confirm Password */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-[#103D35] mb-2">
            Confirm Password
          </label>
          <input
            type="password"
            placeholder="Confirm your password"
            className="w-full bg-white border border-[#D5D0C3] rounded-lg px-4 py-3 outline-none focus:border-[#103D35] transition"
          />
        </div>

        {/* Register Button */}
        <button className="w-full bg-[#103D35] text-white py-3 rounded-lg mt-6 font-semibold hover:bg-[#24594F] transition">
          Create Account
        </button>

        {/* Login Link */}
        <div className="border-t border-[#D5D0C3] mt-6 pt-5 text-center">
          <p className="text-gray-600 text-sm">
            Already have an account?
            <button
              onClick={onLogin}
              className="text-[#103D35] font-semibold ml-1 hover:underline"
            >
              Login
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Register;
