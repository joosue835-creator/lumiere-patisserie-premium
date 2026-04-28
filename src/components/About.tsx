import { motion } from 'motion/react';
import SafeImage from './SafeImage';

export default function About() {
  return (
    <section id="sobre" className="py-60 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-32 items-center">
          
          <div className="md:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="aspect-[4/5] relative overflow-hidden"
            >
              <SafeImage
                src="/images/chef.png"
                alt="Chef at work"
                className="w-full h-full object-cover grayscale-[0.6] hover:grayscale-0 transition-all duration-1000 scale-100 hover:scale-105"
              />
            </motion.div>
            {/* Accent Floating Image */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="absolute -bottom-24 -right-12 w-3/5 aspect-square z-10 hidden lg:block"
            >
              <SafeImage
                src="/images/process.png"
                alt="Process Detail"
                className="w-full h-full object-cover rounded-[0.2rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)]"
              />
            </motion.div>
          </div>

          <div className="md:col-span-6 lg:pl-10">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
            >
              <div className="text-reveal mb-8">
                <motion.span 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="text-[11px] uppercase tracking-[0.5em] font-bold text-brand-bronze block"
                >
                  Legado & Ritual
                </motion.span>
              </div>

              <h2 className="text-5xl md:text-7xl font-serif text-brand-brown mb-12 leading-tight">
                Onde a precisão <br /> 
                <span className="serif-italic text-brand-bronze">encontra a alma.</span>
              </h2>

              <div className="space-y-10 text-brand-brown/50 font-light leading-relaxed text-xl max-w-xl">
                <p>
                  Nascida do desejo de elevar a alta confeitaria ao status de arte colecionável, a Lumière é mais que um atelier. É um espaço de preservação da técnica francesa sob um olhar contemporâneo.
                </p>
                <p>
                  Selecionamos apenas os melhores ingredientes — chocolate belga de origem controlada, favas de baunilha de Madagascar e colheitas locais sazonais — transformando-os através de rigorosas técnicas francesas. Não produzimos em massa; criamos em silêncio e precisão.
                </p>
                
                <div className="grid grid-cols-2 gap-12 mt-16 pt-16 border-t border-brand-brown/5">
                  <div>
                      <h4 className="text-4xl font-serif text-brand-brown mb-2 tracking-tighter">100%</h4>
                      <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-bronze/40 uppercase">Hand-sculpted</span>
                  </div>
                  <div>
                      <h4 className="text-4xl font-serif text-brand-brown mb-2 tracking-tighter">03 dias</h4>
                      <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-bronze/40 uppercase">Processo de Cura</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
