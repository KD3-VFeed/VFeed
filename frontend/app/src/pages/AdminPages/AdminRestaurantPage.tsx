
import { useState } from 'react'
import AdminNavbar from '../../components/AdminNavbar'

interface Restaurant {
    id: string
    name: string
    location: string
    status: string
    rating: string
}

const initialRestaurants: Restaurant[] = [
    { id: 'RST-001', name: 'Spice Garden', location: 'Shivajinagar, Pune', status: 'Approved', rating: '4.5' },
    { id: 'RST-002', name: 'Dragon Wok', location: 'Deccan, Pune', status: 'Active', rating: '4.2' },
    { id: 'RST-003', name: 'Pasta Corner', location: 'Koregaon Park, Pune', status: 'Approved', rating: '4.4' },
    { id: 'RST-004', name: 'Burger Hub', location: 'Baner, Pune', status: 'Active', rating: '4.0' },
    { id: 'RST-005', name: 'The Green Bowl', location: 'Kothrud, Pune', status: 'Pending', rating: '—' },
    { id: 'RST-006', name: 'Urban Tadka', location: 'Aundh, Pune', status: 'Rejected', rating: '—' },
]

function ManageRestaurantsPage() {
    const [restaurants, setRestaurants] = useState(initialRestaurants)
    const [search, setSearch] = useState('')

    const filteredRestaurants = restaurants.filter((restaurant) =>
        restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.location.toLowerCase().includes(search.toLowerCase())
    )

    const updateStatus = (id: string, status: string) => {
        setRestaurants((prev) =>
            prev.map((restaurant) =>
                restaurant.id === id ? { ...restaurant, status } : restaurant
            )
        )
    }

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'Approved':
            case 'Active':
                return 'bg-[#e0f0e6] text-[#1f5c45]'
            case 'Pending':
                return 'bg-[#fdf0d5] text-[#b45309]'
            case 'Rejected':
                return 'bg-[#fbe0e0] text-[#b42318]'
            case 'Inactive':
                return 'bg-gray-100 text-gray-600'
            default:
                return 'bg-gray-100 text-gray-600'
        }
    }

    return (
        <div className="flex flex-col min-h-screen bg-[#f4f0e9] text-[#1f1f1c]">

            <AdminNavbar />

            <main className="flex-1 px-5 py-6 lg:px-10">

                <div className="mb-5">
                    <h1 className="text-3xl font-bold">Manage Restaurants</h1>
                    <p className="mt-1 text-sm text-[#6b6b65]">
                        Review restaurant applications and manage your restaurant directory.
                    </p>
                </div>

                <div className="mb-4">
                    <label className="block mb-2 text-sm font-medium">
                        Search
                    </label>

                    <input
                        type="text"
                        placeholder="Search restaurants by name or location"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full max-w-md h-10 px-3 text-sm bg-white border border-[#e6e2da] rounded-lg outline-none focus:border-[#315f50]"
                    />
                </div>

                <section className="bg-white border border-[#e6e2da] rounded-xl overflow-hidden">

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">

                            <thead>
                                <tr className="bg-[#f4f0e9]">
                                    <th className="px-4 py-3">Restaurant ID</th>
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">Location</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Rating</th>
                                    <th className="px-4 py-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredRestaurants.map((restaurant) => (
                                    <tr
                                        key={restaurant.id}
                                        className="border-t border-[#e6e2da]"
                                    >
                                        <td className="px-4 py-3">{restaurant.id}</td>

                                        <td className="px-4 py-3 font-medium">
                                            {restaurant.name}
                                        </td>

                                        <td className="px-4 py-3">
                                            {restaurant.location}
                                        </td>

                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 text-xs rounded-md ${getStatusStyle(restaurant.status)}`}>
                                                {restaurant.status}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3">
                                            {restaurant.rating === '—' ? '—' : `☆ ${restaurant.rating}`}
                                        </td>

                                        <td className="px-4 py-3">
                                            <div className="flex flex-wrap gap-2">

                                                {restaurant.status === 'Pending' && (
                                                    <button
                                                        onClick={() => updateStatus(restaurant.id, 'Approved')}
                                                        className="px-3 py-1 text-xs text-[#1f5c45] bg-white border border-[#e6e2da] rounded-md hover:bg-[#e0f0e6]"
                                                    >
                                                        Approve
                                                    </button>
                                                )}

                                                <button
                                                    onClick={() => alert(`Edit ${restaurant.name}`)}
                                                    className="px-3 py-1 text-xs bg-white border border-[#e6e2da] rounded-md hover:bg-gray-100"
                                                >
                                                    Edit
                                                </button>

                                                {(restaurant.status === 'Active' || restaurant.status === 'Approved') && (
                                                    <button
                                                        onClick={() => updateStatus(restaurant.id, 'Inactive')}
                                                        className="px-3 py-1 text-xs text-[#b42318] bg-white border border-[#e6e2da] rounded-md hover:bg-[#fbe0e0]"
                                                    >
                                                        Deactivate
                                                    </button>
                                                )}

                                                {restaurant.status === 'Inactive' && (
                                                    <button
                                                        onClick={() => updateStatus(restaurant.id, 'Active')}
                                                        className="px-3 py-1 text-xs text-[#1f5c45] bg-white border border-[#e6e2da] rounded-md"
                                                    >
                                                        Activate
                                                    </button>
                                                )}

                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {filteredRestaurants.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-8 text-center text-[#6b6b65]">
                                            No restaurants found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>
                    </div>

                    <p className="px-4 py-3 text-sm text-[#6b6b65] border-t border-[#e6e2da]">
                        Showing {filteredRestaurants.length} of {restaurants.length} records
                    </p>

                </section>

                <p className="mt-4 text-sm text-[#6b6b65]">
                    Only approved restaurants are visible to customers.
                </p>

            </main>
        </div>
    )
}

export default ManageRestaurantsPage
