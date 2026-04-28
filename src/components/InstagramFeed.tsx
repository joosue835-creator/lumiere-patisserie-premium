import { Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import SafeImage from './SafeImage';
import { SHOP_DATA } from '../constants';

const FEED_IMAGES = [
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1549479904-8b65949ced7a?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1535254973040-607b474cb8c2?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=400&auto=format&fit=crop",
];

export default function InstagramFeed() {
  return (
    <section className="py-60 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between mb-24 gap-12">
          <div className="max-w-xl">
            <div className="text-reveal mb-6">
              <motion.span 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-[11px] uppercase tracking-[0.6em] font-bold text-brand-bronze block"
              >
                Atelier Contemporâneo
              </motion.span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif text-brand-brown leading-tight">
              {SHOP_DATA.instagram}
            </h2>
          </div>
          
          <a 
            href={`https://instagram.com/${SHOP_DATA.instagram.replace('@', '')}`}
            target="_blank"
            rel="no-referrer"
            className="group flex items-center gap-6 text-[10px] uppercase tracking-[0.4em] font-bold text-brand-brown"
          >
            <div className="w-16 h-16 rounded-full border border-brand-brown/10 flex items-center justify-center group-hover:bg-brand-brown group-hover:text-brand-cream transition-all duration-700">
              <Instagram size={18} />
            </div>
            Explorar Galeria Social
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {FEED_IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 1 }}
              className="aspect-square overflow-hidden group cursor-pointer"
            >
              <SafeImage 
                src={img} 
                alt={`Atelier Post ${idx + 1}`} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
