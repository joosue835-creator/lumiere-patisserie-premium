import { motion } from 'motion/react';
import SafeImage from './SafeImage';

const TEXTURES = [
  { id: 1, src: "/images/texture-cocoa.png", title: "Cacau Puro", desc: "Processo artesanal" },
  { id: 2, src: "/images/texture-coulis.png", title: "Coulis Sazonal", desc: "Frutas frescas" },
  { id: 3, src: "/images/texture-gold.png", title: "Ouro 24k", desc: "Toque final" },
  { id: 4, src: "/images/texture-meringue.png", title: "Mergue Suíço", desc: "Textura aveludada" },
];

export default function VisualStory() {
  return (
    <section className="py-60 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-40 items-center">
          <div className="space-y-16">
            <div className="text-reveal">
              <motion.span 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-[11px] uppercase tracking-[0.5em] font-bold text-brand-bronze block"
              >
                A Arte do Detalhe
              </motion.span>
            </div>

            <h2 className="text-6xl md:text-8xl font-serif text-brand-brown leading-tight">
              Uma experiência <br /> <span className="serif-italic text-brand-bronze">multissensorial.</span>
            </h2>

            <p className="text-brand-brown/40 text-xl leading-relaxed max-w-lg font-light">
              Nossa confeitaria não é apenas sobre o paladar. É sobre a arquitetura dos sabores, o contraste das texturas e o impacto visual de cada detalhe esculpido à mão em nosso atelier.
            </p>
            
            <div className="grid grid-cols-2 gap-12 pt-12">
              {TEXTURES.map((t, idx) => (
                <motion.div 
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 1 }}
                  className="space-y-6"
                >
                  <div className="aspect-square bg-brand-beige overflow-hidden">
                    <SafeImage src={t.src} alt={t.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-100 hover:scale-110" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-brand-brown uppercase tracking-[0.3em] mb-1">{t.title}</h4>
                    <p className="text-[9px] text-brand-brown/30 uppercase tracking-[0.4em]">{t.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="relative group">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-[3/4] relative z-10 overflow-hidden"
            >
              <SafeImage 
                src="/images/atelier.png" 
                alt="Atelier Atmosphere"
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
              />
            </motion.div>
            <div className="absolute -inset-10 border border-brand-brown/5 -z-0 rotate-3 group-hover:rotate-0 transition-transform duration-1000"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
