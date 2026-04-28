import { MapPin, Phone, Mail, Instagram, Clock } from 'lucide-react';
import { SHOP_DATA } from '../constants';
import { motion } from 'motion/react';
import SafeImage from './SafeImage';

export default function Contact() {
  return (
    <section id="contato" className="py-24 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-brand-gold mb-3 block">
              Venha nos visitar
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-brown mb-10">Onde a mágica <br /> acontece</h2>
            
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-gold shadow-sm shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-brand-brown/40 mb-2">Localização</h4>
                  <p className="text-brand-brown font-serif text-xl">{SHOP_DATA.address}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-gold shadow-sm shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-brand-brown/40 mb-2">Horários</h4>
                  <p className="text-brand-brown font-serif text-xl">{SHOP_DATA.hours}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-gold shadow-sm shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-brand-brown/40 mb-2">Contato Directo</h4>
                  <p className="text-brand-brown font-serif text-xl">(11) 99999-9999</p>
                  <p className="text-brand-brown/60 text-sm font-light">contato@lumiere.com.br</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="#" className="w-12 h-12 bg-brand-brown text-white rounded-full flex items-center justify-center hover:bg-brand-gold transition-colors duration-300 shadow-lg shadow-brand-brown/20">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 bg-brand-brown text-white rounded-full flex items-center justify-center hover:bg-brand-gold transition-colors duration-300 shadow-lg shadow-brand-brown/20">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full h-[450px] lg:h-auto rounded-[3rem] overflow-hidden shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-1000 group"
          >
             {/* Simulating a map/location vibe with a nice photo or placeholder */}
             <div className="absolute inset-0 bg-brand-brown/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
             <SafeImage 
                src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1200&auto=format&fit=crop" 
                alt="Interior da nossa loja Lumière Pâtisserie" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                 <div className="bg-white/90 backdrop-blur px-8 py-4 rounded-2xl shadow-2xl border border-brand-gold/20 flex items-center gap-4 group-hover:translate-y-2 transition-transform duration-500">
                    <MapPin className="text-brand-gold" />
                    <span className="font-serif text-brand-brown text-lg">Estamos aqui</span>
                 </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
