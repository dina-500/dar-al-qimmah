import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Packages from './components/Packages';
import Hotels from './components/Hotels';
import Buses from './components/Buses';
import Footer from './components/Footer';

import Experience from './components/Experience';
import TripBenefits from './components/TripBenefits';
import PackageShowcase from './components/PackageShowcase';
import TripSchedule from './components/TripSchedule';
import FeaturedHotels from './components/FeaturedHotels';
import BusPackages from './components/BusPackages';
import BookingForm from "./booking/BookingForm";


function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({
          behavior: 'smooth',
        });
      }, 100);

      return () => clearTimeout(timer);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <TripBenefits />
      <PackageShowcase />
      <TripSchedule />
      <FeaturedHotels />
      <BusPackages />
      <BookingForm />
    </>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/buses" element={<Buses />} />
        <Route path="/booking" element={<BookingForm />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
