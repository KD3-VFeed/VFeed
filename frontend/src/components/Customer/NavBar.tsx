  import { ShoppingCart , MapPin ,Zap ,Star} from "lucide-react"
  function Navbar() {
    return (
        <nav className="w-full bg-white">
            <div className="flex items-center justify-between px-16 py-4">
                <div className = "font-bold text-3xl text-[#174F46]">
                    VFeed
                </div>

                <div className=" flex gap-8 text-gray-700">
                    <a href="/">Home</a>
                    <a href="/restaurants">Restaurants</a>
                    <a href="/orders">About</a>
                    <a href="/orders">Contact</a>
                </div>

                <div className="flex items-center  gap-3 text-gray-700">
                     <div className="flex items-center gap-2">
                        <MapPin size={20} />
                        <span>Pune, India</span>
                     </div>

                    <div className="flex items-center gap-2">
                        <ShoppingCart size={22} />
                        <span>Cart</span>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
