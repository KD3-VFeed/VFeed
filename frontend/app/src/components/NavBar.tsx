function Navbar() {
    return (
        <header className="flex justify-between items-center h-[88px] px-[52px] bg-white border-b border-[#e6e2da]">
            <div className="text-[34px] font-bold text-[#1f5c45]">VFeed</div>
            <nav className="flex gap-12 h-full">
                <a href="#" className="flex items-center text-[18px] text-[#5a5a55] border-b-2 border-transparent">Home</a>
                <a href="#" className="flex items-center text-[18px] text-[#5a5a55] border-b-2 border-transparent">Nearby Restaurants</a>
                <a href="#" className="flex items-center text-[18px] text-[#5a5a55] border-b-2 border-transparent">About</a>
                <a href="#" className="flex items-center text-[18px] text-[#5a5a55] border-b-2 border-transparent">My Orders</a>
                <a href="#" className="flex items-center text-[18px] font-semibold text-[#1f5c45] border-b-2 border-[#1f5c45]">Profile</a>
            </nav>
        </header>
    )
}

export default Navbar
