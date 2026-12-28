//import { Home } from "lucide-react"
import Navbar from "./components/Customer/NavBar"
import Home from "./pages/PublicPages/Home"  
import { Routes, Route } from "react-router-dom"

function App() {
    return (
        <>
            <Navbar/>
            <Home/>
            <Routes>
            </Routes>
        </>
    )
}

export default App