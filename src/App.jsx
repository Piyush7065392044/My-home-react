import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
import Navbar from "./components/navbar";
import Home from "./pages/navbars/home";
import About from "./pages/navbars/about";
import Services from "./pages/navbars/services";
import Contact from "./pages/navbars/contect";
import Explore from "./pages/navbars/explore";   // ✅ naya import

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/explore" element={<Explore />} />   {/* ✅ naya route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
