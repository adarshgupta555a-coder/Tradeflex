import React from 'react'
import Navbar from '../components/Navbar'
import Ticker from "../components/Home/Ticker";
import HeroSection from "../components/Home/HeroSection";
import ServicesSection from '../components/Home/ServicesSection';
import StatsBanner from '../components/Home/StatsBanner';
import Testimonials from "../components/Home/Testimonials";
import AboutSection from "../components/Home/AboutSection";
import ContactSection from '../components/Home/ContactSection';
import CTARegister from '../components/Home/CTARegister';
import Footer from '../components/Home/Footer';

const HomePage = () => {
  return (
 <>
  {/* ========== NAVBAR ========== */}
    {/* <Navbar/> */}
  {/* ========== TICKER ========== */}
  <Ticker/>
  {/* ========== HERO SECTION ========== */}
  <HeroSection/>
  {/* ========== SERVICES SECTION ========== */}
  <ServicesSection/>
  {/* ========== STATS BANNER ========== */}
  <StatsBanner/>
  {/* ========== TESTIMONIALS – CSS-ONLY INFINITE SLIDER ========== */}
  <Testimonials/>
  {/* ========== ABOUT SECTION ========== */}
    <AboutSection/>
  {/* ========== CONTACT SECTION ========== */}
  <ContactSection/>
  {/* ========== REGISTER CTA SECTION ========== */}
  <CTARegister/>
  {/* ========== FOOTER ========== */}
  <Footer/>
</>

  )
}

export default HomePage
