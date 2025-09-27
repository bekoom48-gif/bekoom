import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Comparison from './components/Comparison';
import Process from './components/Process';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import BookingPage from './components/BookingPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const HomePage = () => (
    <div className="min-h-screen bg-black text-white">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <Hero setCurrentPage={setCurrentPage} />
      <About />
      <Services setCurrentPage={setCurrentPage} />
      <CaseStudies />
      <Comparison setCurrentPage={setCurrentPage} />
      <Process />
      <Team />
      <FAQ />
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );

  return currentPage === 'home' ? <HomePage /> : <BookingPage currentPage={currentPage} setCurrentPage={setCurrentPage} />;
}

export default App;