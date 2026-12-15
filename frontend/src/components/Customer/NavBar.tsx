   function Navbar() {
    return (
        <nav className="w-full bg-white">
            <div className="flex items-center justify-between px-16 py-4">
                <div className = "font-bold text-3xl text-[#174F46]">
                    VFeed.com
                </div>

                <div className=" flex gap-8 text-gray-700">
                    <a href="/">Home</a>
                    <a href="/restaurants">Restaurants</a>
                    <a href="/orders">My orders</a>
                </div>

                <div className="flex items-center  gap-3 text-gray-700">
                    <span>Pune, India</span>
                    <span>Cart</span>
                    <span>AK</span>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
