import { motion } from 'motion/react';
import { PRODUCTS, SHOP_DATA } from '../constants';
import SafeImage from './SafeImage';

export default function Featured() {
  const featured = PRODUCTS.filter(p => p.trending).slice(0, 2);

  return (
    <section id="destaques" className="py-60 bg-brand-beige overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-40">
          <div className="text-reveal mb-6">
            <motion.span 
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-[11px] uppercase tracking-[0.6em] font-bold text-brand-bronze block"
            >
              Masterpieces
            </motion.span>
          </div>
          <h2 className="text-6xl md:text-8xl font-serif text-brand-brown">Coleção <span className="serif-italic">Signature.</span></h2>
        </div>

        <div className="space-y-60">
          {featured.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-32 ${
                idx % 2 === 0 ? '' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Product Visual */}
              <div className="w-full lg:w-[55%] aspect-square relative group">
                <div className="absolute inset-0 bg-brand-brown/5 group-hover:scale-105 transition-transform duration-1000"></div>
                <SafeImage
                  src={product.image}
                  alt={product.alt || product.name}
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105"
                />
                <motion.span 
                   className="absolute -bottom-10 -left-10 text-[12rem] font-serif text-brand-brown/5 pointer-events-none hidden lg:block"
                >
                  0{idx + 1}
                </motion.span>
              </div>

              {/* Product Story */}
              <div className="w-full lg:w-[45%] text-left">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-bronze/40 mb-6 block">
                  Artigo N. {product.id}
                </span>
                <h3 className="text-5xl md:text-6xl font-serif text-brand-brown mb-8 leading-tight">
                  {product.name}
                </h3>
                <p className="text-brand-brown/50 font-light text-xl leading-relaxed mb-12">
                  {product.description} Uma meticulosa construção de camadas que desafia a percepção, entregando uma experiência de luxo em cada fragmento.
                </p>
                <div className="flex items-center gap-14">
                    <span className="text-3xl font-serif text-brand-brown">{product.price}</span>
                    <a
                        href={`https://wa.me/${SHOP_DATA.phone}`}
                        className="text-[11px] uppercase tracking-[0.4em] font-bold text-brand-brown pb-3 border-b-2 border-brand-brown hover:text-brand-bronze hover:border-brand-bronze transition-all duration-700"
                    >
                        Solicitar Private Order
                    </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
