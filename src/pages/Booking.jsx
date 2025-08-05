 import React from 'react';
import Navbar from '../components/Navbar';
import AboutUs from '../components/AboutUs';
import BookingSlider from '../components/BookingSlider';
import ExploreRooms from '../components/ExploreRooms';
import LuxuryLiving from '../components/LuxuryLiving';
import OurStaff from '../components/OurStaff';
import NewsLetter from '../components/NewsLetter';
import Footer from '../components/Footer';

const Booking = () => {
  return (
    <>
    <div className="container-xxl bg-white p-0">
        <Navbar />
        <BookingSlider />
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

export default Booking;
