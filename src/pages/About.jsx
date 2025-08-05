import React from 'react';
import Navbar from '../components/Navbar';
import AboutUs from '../components/AboutUs';
import AboutSlider from '../components/AboutSlider';
import ExploreRooms from '../components/ExploreRooms';
import LuxuryLiving from '../components/LuxuryLiving';
import OurStaff from '../components/OurStaff';
import NewsLetter from '../components/NewsLetter';
import Footer from '../components/Footer';

const About = () => {
  return (
    <>
    <div className="container-xxl bg-white p-0">
        <Navbar />
        <AboutSlider />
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

export default About;
