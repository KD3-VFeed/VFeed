import { useState } from "react";
import { ShoppingCart, MapPin } from "lucide-react";
import Login from "../../pages/PublicPages/LogIn";

function Navbar() {
    const [showLogin,setShowLogin] = useState(false);
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 px-3 sm:px-6 lg:px-12 py-4">

        {/* Logo */}
        <div className="font-bold text-2xl sm:text-3xl text-[#174F46] whitespace-nowrap">
          VFeed
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-3 sm:gap-5 lg:gap-7 text-sm sm:text-base text-gray-700 whitespace-nowrap">

          <a href="/" className="border-b-2 border-transparent hover:border-[#103D35] hover:text-[#103D35] transition py-1">
            Home
          </a>

          <a href="/restaurants" className="border-b-2 border-transparent hover:border-[#103D35] hover:text-[#103D35] transition py-1">
            Restaurants
          </a>

          <a href="/about" className="border-b-2 border-transparent hover:border-[#103D35] hover:text-[#103D35] transition py-1">
            About
          </a>

          <a href="/contact" className="border-b-2 border-transparent hover:border-[#103D35] hover:text-[#103D35] transition py-1">
            Contact
          </a>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3 sm:gap-4 text-gray-700 whitespace-nowrap">

          <div className="flex items-center gap-1">
            <MapPin size={18} />
            <span className="text-sm">Pune, India</span>
          </div>

          <div className="flex items-center gap-1 cursor-pointer">
            <ShoppingCart size={20} />
            <span className="text-sm">Cart</span>
          </div>

          <button
            onClick={() => setShowLogin(true)}
            className="bg-[#103D35] text-white px-3 sm:px-5 py-2 rounded-xl font-semibold text-sm hover:bg-[#24594F] transition"
            >
            Login
            </button>

        </div>

      </div>
      {showLogin && (
        <Login onClose={() => setShowLogin(false)} />
    )}
    </nav>
  );
}

export default Navbar;
