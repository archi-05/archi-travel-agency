import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './Home'
import Destinations from './Destinations'
import Packages from './Packages'
import Gallery from './Gallery'
import Contact from './Contact'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <header>
        <nav className="navBar">
          <h2>CountryEscape</h2>
          <ul className="navMenu">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/destinations">Destinations</Link></li>
            <li><Link to="/packages">Packages</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/packages" element={<Packages/>} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer>
        <p>© 2026 CountryEscape Travel. All Rights Reserved.</p>
      </footer>
    </BrowserRouter>
  )
}
