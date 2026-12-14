import { Routes, Route } from 'react-router'

import AdminDashboardPage from './pages/AdminPages/AdminDashboard'
import AdminRestaurantsPage from './pages/AdminPages/AdminRestaurantPage'

function App() {
    return (
        <Routes>
            <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
            <Route path="/admin/restaurants" element={<AdminRestaurantsPage />} />
        </Routes>
    )
}

export default App