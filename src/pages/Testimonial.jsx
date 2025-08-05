 import React from 'react';
import Navbar from '../components/Navbar';
import AboutUs from '../components/AboutUs';
import TestimonialSlider from '../components/TestimonialSlider';
import ExploreRooms from '../components/ExploreRooms';
import LuxuryLiving from '../components/LuxuryLiving';
import OurStaff from '../components/OurStaff';
import NewsLetter from '../components/NewsLetter';
import Footer from '../components/Footer';

const Testimonial = () => {
  return (
    <>
    <div className="container-xxl bg-white p-0">
        <Navbar />
        <TestimonialSlider />
        <AboutUs />
        <ExploreRooms />
        <LuxuryLiving />
        <OurStaff />
        <NewsLetter />
        <Footer />
    </div>
    </>
  );
};

export default Testimonial;
