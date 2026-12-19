import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import MyServices from './pages/MyServices';
import Reviews from './pages/Reviews';
import Feq from './pages/Feq';
import Contact from './pages/Contact';
import AccessibilityMenu from './components/AccessibilityMenu';


function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<MyServices />} />
        <Route path="/feq" element={<Feq />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
          <AccessibilityMenu />

    </Router>
  );
}

export default App;