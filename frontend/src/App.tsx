//import { Home } from "lucide-react"
import Navbar from "./components/Customer/NavBar"
import Home from "./pages/PublicPages/Home"  
import Footer from "./components/Customer/HomeFooter" 
import { Routes, Route } from "react-router-dom"

function App() {
    return (
        <>
            <Navbar/>
            <Home/>
            <Footer/>
            <Routes>
            </Routes>
        </>
    )
}

export default App



