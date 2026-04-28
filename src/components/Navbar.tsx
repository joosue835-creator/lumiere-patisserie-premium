import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SHOP_DATA } from '../constants';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Coleções', href: '#cardapio' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Legado', href: '#sobre' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-10'}`}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 items-center">
        
        {/* Left Links */}
        <div className="hidden lg:flex items-center space-x-12">
          {navLinks.slice(0, 2).map((link) => (
            <a key={link.name} href={link.href} className="text-[10px] uppercase tracking-[0.3em] font-semibold text-brand-brown/60 hover:text-brand-brown transition-colors link-underline">
              {link.name}
            </a>
          ))}
        </div>

        {/* Center Logo */}
        <a href="#" className="flex flex-col items-center justify-self-center group">
          <span className="text-2xl md:text-3xl font-serif tracking-tighter text-brand-brown group-hover:text-brand-bronze transition-colors duration-500">
            Lumière
          </span>
          <span className="text-[8px] md:text-[9px] tracking-[0.5em] uppercase -mt-1 opacity-50 font-medium">
            Atelier
          </span>
        </a>

        {/* Right Links */}
        <div className="flex items-center justify-end space-x-12">
          <div className="hidden lg:flex items-center space-x-12">
            {navLinks.slice(2).map((link) => (
              <a key={link.name} href={link.href} className="text-[10px] uppercase tracking-[0.3em] font-semibold text-brand-brown/60 hover:text-brand-brown transition-colors link-underline">
                {link.name}
              </a>
            ))}
          </div>
          
          <a
            href={`https://wa.me/${SHOP_DATA.phone}`}
            className="hidden lg:block bg-brand-brown text-white px-8 py-3 rounded-full text-[9px] uppercase tracking-[0.3em] font-bold hover:bg-brand-bronze transition-all duration-500 shadow-xl shadow-brand-brown/5"
          >
            Encomendar
          </a>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-brand-brown" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-cream z-[60] flex flex-col p-10"
          >
            <div className="flex justify-between items-center mb-24">
              <span className="text-2xl font-serif text-brand-brown">Lumière</span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X size={24} className="text-brand-brown" />
              </button>
            </div>
            
            <div className="flex flex-col space-y-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-4xl font-serif text-brand-brown hover:text-brand-bronze transition-colors italic"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="mt-auto pt-12 border-t border-brand-brown/5">
              <a
                href={`https://wa.me/${SHOP_DATA.phone}`}
                className="w-full bg-brand-brown text-white py-5 rounded-full text-center font-bold tracking-[0.3em] uppercase text-[10px] block"
              >
                Encomendar via WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
