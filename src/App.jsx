import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Header from './components/Header.jsx'
import Home from "./pages/Home.jsx"
import Services from "./pages/Services.jsx"
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact.jsx"
import Footer from './components/Footer.jsx'
import MentionsLegales from "./pages/MentionsLegales.jsx"


function App() {
  return (
    <Router>
      <div className="app-container"></div>
       <Header />
       <div className="main-content"></div>
      
      <div className="container mt-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  )
  
}

export default App