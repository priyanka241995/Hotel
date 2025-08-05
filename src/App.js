import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import your pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Room from './pages/Room';
import Services from './pages/Services';
import Booking from './pages/Booking';
import Testimonial from './pages/Testimonial';
import Team from './pages/Team';


function App() {
  return ( <BrowserRouter>
      <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/about" element={<About />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/rooms" element={<Room />} />
         <Route path="services" element={<Services />} />
         <Route path="booking" element={<Booking />} />
         <Route path="testimonial" element={<Testimonial />} />
         <Route path="team" element={<Team />} />
      </Routes>
    </BrowserRouter>
    );
}

export default App;
