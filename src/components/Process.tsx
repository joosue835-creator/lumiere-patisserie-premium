import { STEPS, SHOP_DATA } from '../constants';
import { motion } from 'motion/react';

export default function Process() {
  return (
    <section id="processo" className="py-60 bg-brand-brown">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-baseline justify-between mb-32 gap-8">
          <div className="max-w-xl">
            <div className="text-reveal mb-6">
              <motion.span 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-[11px] uppercase tracking-[0.6em] font-bold text-brand-gold block"
              >
                O Ritual
              </motion.span>
            </div>
            <h2 className="text-5xl md:text-7xl font-serif text-brand-cream leading-tight">
              O caminho até a <br /> <span className="serif-italic text-brand-gold">sua celebração.</span>
            </h2>
          </div>
          <p className="text-brand-cream/30 text-lg font-light max-w-sm uppercase tracking-widest leading-relaxed">
            Um processo meticuloso focado em cada detalhe da sua encomenda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {STEPS.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative group h-full"
            >
              <div className="mb-12">
                <span className="text-[10px] font-bold text-brand-gold uppercase tracking-[0.4em] block mb-4">
                  Fase 0{idx + 1}
                </span>
                <div className="h-[1px] w-full bg-brand-cream/10 relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: idx * 0.2 }}
                    className="absolute inset-0 bg-brand-gold"
                  ></motion.div>
                </div>
              </div>
              
              <h3 className="text-3xl font-serif text-brand-cream mb-6 group-hover:text-brand-gold transition-colors duration-700">
                {step.title}
              </h3>
              
              <p className="text-brand-cream/40 font-light leading-relaxed text-base">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-40 pt-16 border-t border-brand-cream/5 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-brand-gold animate-pulse rounded-full"></div>
              <span className="text-brand-cream/50 text-[10px] uppercase tracking-[0.3em] font-medium">Encomendas com 48h de antecedência</span>
            </div>
            <a 
              href={`https://wa.me/${SHOP_DATA.phone}`}
              className="text-brand-gold text-[10px] uppercase tracking-[0.4em] font-bold border-b border-brand-gold/30 pb-2 hover:border-brand-gold transition-all duration-500"
            >
              Iniciar Consultoria Privada
            </a>
        </div>
      </div>
    </section>
  );
}
