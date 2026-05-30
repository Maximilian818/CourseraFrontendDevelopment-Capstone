import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Sports from './pages/Sports/Sports';
import Events from './pages/Events/Events';
import Membership from './pages/Membership/Membership';
import Contact from './pages/Contact/Contact';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/about"      element={<About />} />
          <Route path="/sports"     element={<Sports />} />
          <Route path="/events"     element={<Events />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/contact"    element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
