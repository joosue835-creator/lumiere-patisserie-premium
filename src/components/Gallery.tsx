import { motion } from 'motion/react';
import { GALLERY } from '../constants';
import SafeImage from './SafeImage';

export default function Gallery() {
  return (
    <section id="galeria" className="py-40 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-32">
          <span className="text-[10px] uppercase tracking-[0.5em] font-medium text-brand-bronze mb-6 block">
            Curadoria Visual
          </span>
          <h2 className="text-5xl md:text-8xl font-serif text-brand-brown">Olhar do Atelier</h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10">
          {GALLERY.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 1, ease: "easeOut" }}
              className="relative group break-inside-avoid overflow-hidden"
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                className="w-full h-auto grayscale-[0.2] hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-brown/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-10 backdrop-blur-[2px]">
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-white border-b border-brand-gold/50 pb-2">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
