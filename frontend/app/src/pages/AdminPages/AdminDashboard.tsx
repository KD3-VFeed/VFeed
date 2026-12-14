import AdminNavbar from '../../components/AdminNavbar'

function AdminDashboardPage() {
    return (
        <div className="flex flex-col h-screen bg-[#f4f0e9] text-[#1f1f1c]">

            <AdminNavbar />

            {/*PAGE BODY (scrolls inside only if the screen is too small) */}
            <main className="flex-1 min-h-0 overflow-y-auto px-5 py-5 lg:px-10 lg:py-6">

                {/* ---------- SECTION 1: heading ---------- */}
                <div className="mb-4">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <p className="mt-1 text-sm text-[#6b6b65]">An overview of your users, restaurants, and orders.</p>
                </div>

                {/* ---------- SECTION 2: stat cards (2 per row on small screens, 4 on large) ---------- */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
                    
                    <div className="p-5 bg-white border border-[#e6e2da] rounded-xl">
                        <p className="text-sm text-[#6b6b65]">Total Restaurants</p>
                        <p className="mt-2 text-3xl font-bold">86</p>
                    </div>
                    <div className="p-5 bg-white border border-[#e6e2da] rounded-xl">
                        <p className="text-sm text-[#6b6b65]">Total Orders</p>
                        <p className="mt-2 text-3xl font-bold">5,392</p>
                    </div>
                    <div className="p-5 bg-white border border-[#e6e2da] rounded-xl">
                        <p className="text-sm text-[#6b6b65]">Pending Approvals</p>
                        <p className="mt-2 text-3xl font-bold">7</p>
                    </div>
                </div>

                {/* ---------- SECTION 3: recent orders table ---------- */}
                <section className="mb-5 bg-white border border-[#e6e2da] rounded-xl">
                    <h2 className="px-5 pt-5 pb-3 text-xl font-semibold">Recent Orders</h2>

                    {/* overflow-x-auto lets the table scroll sideways on very small screens */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="bg-[#f4f0e9] font-semibold">
                                    <th className="px-5 py-3">Order ID</th>
                                    <th className="px-5 py-3">Customer</th>
                                    <th className="px-5 py-3">Restaurant</th>
                                    <th className="px-5 py-3">Amount</th>
                                    <th className="px-5 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                            {/* order 1 */}
                            <tr className="border-t border-[#e6e2da]">
                                <td className="px-5 py-3">VF-1048</td>
                                <td className="px-5 py-3">Rahul Sharma</td>
                                <td className="px-5 py-3">Spice Garden</td>
                                <td className="px-5 py-3">₹399</td>
                                <td className="px-5 py-3">
                                    <span className="px-2.5 py-1 text-xs rounded-md bg-[#fdf0d5] text-[#b45309]">Preparing</span>
                                </td>
                            </tr>
                            {/* order 2 */}
                            <tr className="border-t border-[#e6e2da]">
                                <td className="px-5 py-3">VF-1047</td>
                                <td className="px-5 py-3">Ananya Desai</td>
                                <td className="px-5 py-3">Dragon Wok</td>
                                <td className="px-5 py-3">₹560</td>
                                <td className="px-5 py-3">
                                    <span className="px-2.5 py-1 text-xs rounded-md bg-[#fdf0d5] text-[#b45309]">Pending</span>
                                </td>
                            </tr>
                            {/* order 3 */}
                            <tr className="border-t border-[#e6e2da]">
                                <td className="px-5 py-3">VF-1046</td>
                                <td className="px-5 py-3">Aarav Patil</td>
                                <td className="px-5 py-3">Pasta Corner</td>
                                <td className="px-5 py-3">₹620</td>
                                <td className="px-5 py-3">
                                    <span className="px-2.5 py-1 text-xs rounded-md bg-[#e0f0e6] text-[#1f5c45]">Completed</span>
                                </td>
                            </tr>
                            {/* order 4 */}
                            <tr className="border-t border-[#e6e2da]">
                                <td className="px-5 py-3">VF-1045</td>
                                <td className="px-5 py-3">Priya Shah</td>
                                <td className="px-5 py-3">Burger Hub</td>
                                <td className="px-5 py-3">₹320</td>
                                <td className="px-5 py-3">
                                    <span className="px-2.5 py-1 text-xs rounded-md bg-[#e0f0e6] text-[#1f5c45]">Accepted</span>
                                </td>
                            </tr>
                            {/* order 5 */}
                            <tr className="border-t border-[#e6e2da]">
                                <td className="px-5 py-3">VF-1044</td>
                                <td className="px-5 py-3">Neha Kulkarni</td>
                                <td className="px-5 py-3">Spice Garden</td>
                                <td className="px-5 py-3">₹485</td>
                                <td className="px-5 py-3">
                                    <span className="px-2.5 py-1 text-xs rounded-md bg-[#fbe0e0] text-[#b42318]">Cancelled</span>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <p className="px-5 py-3 text-sm text-[#6b6b65] border-t border-[#e6e2da]">Showing 5 of 5 records</p>
                </section>
            </main>
        </div>
    )
}

export default AdminDashboardPage