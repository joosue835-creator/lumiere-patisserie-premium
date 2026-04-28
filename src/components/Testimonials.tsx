import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../constants';

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-beige overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-brand-bronze mb-3 block">
            Vozes da Experiência
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-brown">O que dizem nossos clientes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-sm relative group hover:shadow-xl transition-all duration-500"
            >
              <Quote className="absolute top-8 right-10 text-brand-beige group-hover:text-brand-rose transition-colors duration-500" size={40} />
              <div className="flex gap-1 mb-6 text-brand-gold">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-brand-brown/70 italic font-serif text-lg leading-relaxed mb-8">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-rose rounded-full flex items-center justify-center text-brand-brown font-bold text-xs uppercase">
                  {t.name.charAt(0)}
                </div>
                <span className="font-bold text-xs uppercase tracking-widest text-brand-brown">{t.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
