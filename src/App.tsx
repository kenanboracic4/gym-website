import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Equipment } from './components/Equipment';
import { Pricing } from './components/Pricing';
import { Reviews } from './components/Reviews';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
export function App() {
  return <div className="bg-black text-white min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Equipment />
        <Pricing />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </div>;
}