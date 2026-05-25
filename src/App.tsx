/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWorks from './components/SelectedWorks';
import Journal from './components/Journal';
import Explorations from './components/Explorations';
import Stats from './components/Stats';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock scroll while loading
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isLoading]);

  return (
    <main className="relative min-h-screen selection:bg-white/10 selection:text-white">
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {/* Main Content (Hidden while loading to prevent CLS) */}
      <div className={isLoading ? "opacity-0 invisible h-0 overflow-hidden" : "opacity-100 visible"}>
        <Navbar />
        <Hero />
        <Services />
        <SelectedWorks />
        <Stats />
        <Testimonials />
        <Journal />
        <Explorations />
        <Booking />
        <Footer />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: hsl(0 0% 4%);
        }
        ::-webkit-scrollbar-thumb {
          background: hsl(0 0% 12%);
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: hsl(0 0% 20%);
        }
      `}} />
    </main>
  );
}
