import { useEffect, useRef, useState } from 'react'

function AdminNavbar() {
    // true = dropdown is open, false = closed
    const [isOpen, setIsOpen] = useState(false)

    // a reference to the Profile + dropdown wrapper, used to detect clicks outside it
    const menuRef = useRef<HTMLDivElement>(null)

    // close the dropdown when the user clicks anywhere outside of it
    useEffect(() => {
        const handleOutsideClick = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleOutsideClick)
        return () => document.removeEventListener('mousedown', handleOutsideClick)
    }, [])

    const handleProfileClick = () => {
        setIsOpen(!isOpen)
    }

    const handleItemClick = () => {
        
        setIsOpen(false) // close the menu after choosing an item
    }

    const handleLogoutClick = () => {
        console.log('logout')
        setIsOpen(false)
    }

    const itemClass = 'block px-4 py-2.5 text-sm text-[#1f1f1c] hover:bg-[#f4f0e9]'

    return (
        <div className="navbar min-h-0 h-16 px-5 lg:px-10 bg-white border-b border-[#e6e2da]">
            {/* logo */}
            <div className="navbar-start">
                <span className="text-2xl font-bold text-[#1f5c45]">VFeed</span>
            </div>

            {/* links */}
            <nav className="navbar-end gap-5 lg:gap-8 h-full">
                <a href="#" className="flex items-center h-full text-[15px] font-semibold text-[#1f5c45] border-b-2 border-[#1f5c45]">Dashboard</a>
                <a href="#" className="flex items-center h-full text-[15px] text-[#5a5a55] border-b-2 border-transparent hover:text-[#1f5c45]">Restaurants</a>
                <a href="#" className="flex items-center h-full text-[15px] text-[#5a5a55] border-b-2 border-transparent hover:text-[#1f5c45]">Categories</a>
                <a href="#" className="flex items-center h-full text-[15px] text-[#5a5a55] border-b-2 border-transparent hover:text-[#1f5c45]">Users</a>

                {/* ===== PROFILE + DROPDOWN (where Logout used to be) ===== */}
                <div ref={menuRef} className="relative h-full">
                    <button
                        onClick={handleProfileClick}
                        aria-expanded={isOpen}
                        className={
                            'flex items-center gap-1 h-full text-[15px] border-b-2 border-transparent cursor-pointer ' +
                            (isOpen ? 'text-[#1f5c45]' : 'text-[#5a5a55] hover:text-[#1f5c45]')
                        }
                    >
                        Profile
                        {/* small arrow that turns upside down when open */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className={'w-4 h-4 transition-transform ' + (isOpen ? 'rotate-180' : '')}
                        >
                            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                        </svg>
                    </button>

                    {/* the dropdown panel: only drawn when isOpen is true */}
                    {isOpen && (
                        <div className="absolute right-0 top-full z-50 w-56 py-1 bg-white border border-[#e6e2da] rounded-lg shadow-lg">
                            <a href="#" onClick={handleItemClick} className={itemClass}>Manage Restaurants</a>
                            <a href="#" onClick={handleItemClick} className={itemClass}>Categories</a>
                            <a href="#" onClick={handleItemClick} className={itemClass}>Users</a>

                            {/* divider, then logout */}
                            <div className="my-1 border-t border-[#e6e2da]"></div>
                            <button onClick={handleLogoutClick} className="block w-full px-4 py-2.5 text-sm text-left text-[#b42318] hover:bg-[#f4f0e9] cursor-pointer">
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </nav>
        </div>
    )
}

export default AdminNavbar