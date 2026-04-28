/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Featured from './components/Featured';
import Gallery from './components/Gallery';
import About from './components/About';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import VisualStory from './components/VisualStory';
import Logistics from './components/Logistics';
import InstagramFeed from './components/InstagramFeed';

export default function App() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <Hero />
      
      <Logistics />
      
      <VisualStory />
      
      <Menu />
      
      <Featured />
      
      <About />
      
      <Process />
      
      <Testimonials />
      
      <Gallery />

      <InstagramFeed />
      
      <Contact />
      
      <Footer />
      
      <FloatingWhatsApp />
    </main>
  );
}
