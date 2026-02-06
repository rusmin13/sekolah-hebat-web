
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import News from './components/News';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Navbar isScrolled={isScrolled} />
      
      <main>
        <section id="beranda">
          <Hero />
        </section>

        <section id="stats" className="py-12 bg-white">
          <Stats />
        </section>

        <section id="akademik" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Program Unggulan Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Kami mengintegrasikan teknologi modern dengan pendidikan berkarakter untuk menciptakan pemimpin masa depan.</p>
          </div>
          <Features />
        </section>

        <section id="berita" className="py-20 bg-white">
          <News />
        </section>

        <section id="testimoni" className="py-20 bg-indigo-900 text-white">
          <Testimonials />
        </section>
      </main>

      <Footer />
      
      {/* Floating AI Assistant */}
      <AIAssistant />
    </div>
  );
};

export default App;
