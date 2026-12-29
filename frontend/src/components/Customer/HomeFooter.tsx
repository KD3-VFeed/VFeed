

function Footer() {
  return (

<footer className="bg-[#103D35] text-white px-6 sm:px-10 lg:px-18 py-12 mt-12">

  <div className="max-w-7xl mx-auto">

    {/* Footer Main Content */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Brand */}
      <div>
        <h2 className="text-3xl font-bold text-[#D5B98C]">VFeed.</h2>
        <p className="text-[#E5E7D8] text-sm leading-relaxed mt-4 max-w-xs">
          Good food, great moments. Discover your favourite restaurants
          and get delicious meals delivered right to your doorstep.
        </p>
      </div>

      {/* Explore */}
      <div>
        <h3 className="font-bold text-lg mb-4">Explore</h3>
        <ul className="flex flex-col gap-3 text-sm text-[#E5E7D8]">
          <li><a href="/" className="hover:text-[#D5B98C] transition">Home</a></li>
          <li><a href="/restaurants" className="hover:text-[#D5B98C] transition">Restaurants</a></li>
          <li><a href="/orders" className="hover:text-[#D5B98C] transition">My Orders</a></li>
          <li><a href="/about" className="hover:text-[#D5B98C] transition">About Us</a></li>
        </ul>
      </div>

      {/* Popular Categories */}
      <div>
        <h3 className="font-bold text-lg mb-4">Popular Categories</h3>
        <ul className="flex flex-col gap-3 text-sm text-[#E5E7D8]">
          <li>Pizza</li>
          <li>Burgers</li>
          <li>Chinese</li>
          <li>Desserts</li>
          <li>Healthy Food</li>
        </ul>
      </div>

      {/* Support */}
      <div>
        <h3 className="font-bold text-lg mb-4">Help & Support</h3>
        <ul className="flex flex-col gap-3 text-sm text-[#E5E7D8]">
          <li><a href="/contact" className="hover:text-[#D5B98C] transition">Contact Us</a></li>
          <li><a href="/faq" className="hover:text-[#D5B98C] transition">FAQs</a></li>
          <li><a href="/privacy" className="hover:text-[#D5B98C] transition">Privacy Policy</a></li>
          <li><a href="/terms" className="hover:text-[#D5B98C] transition">Terms & Conditions</a></li>
        </ul>
      </div>

    </div>

    {/* Bottom Footer */}
    <div className="border-t border-[#45665F] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#E5E7D8]">
      <p>© 2026 VFeed. All rights reserved.</p>
      <p>Made with ♥ for food lovers.</p>
    </div>

  </div>
</footer>
  );
}

export default Footer;
