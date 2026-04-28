import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, PRODUCTS, SHOP_DATA } from '../constants';
import SafeImage from './SafeImage';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);

  const filteredProducts = PRODUCTS.filter((p) => p.categoryId === activeCategory);

  return (
    <section id="cardapio" className="py-60 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 gap-12">
          <div className="max-w-2xl">
            <div className="text-reveal mb-6">
              <motion.span 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-[11px] uppercase tracking-[0.6em] font-bold text-brand-bronze block"
              >
                Curadoria Sazonal
              </motion.span>
            </div>
            <h2 className="text-6xl md:text-8xl font-serif text-brand-brown leading-tight">
              A Coleção <br /> <span className="serif-italic">de Inverno.</span>
            </h2>
          </div>
          
          {/* Category Filters */}
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-[12px] uppercase tracking-[0.3em] font-bold transition-all duration-700 pb-3 border-b-2 ${
                  activeCategory === cat.id
                    ? 'text-brand-brown border-brand-brown'
                    : 'text-brand-brown/20 border-transparent hover:text-brand-brown hover:border-brand-brown/10'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Products Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-32">
          <AnimatePresence mode="wait">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.8, delay: idx * 0.05 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] mb-10 overflow-hidden bg-brand-cream relative">
                  <SafeImage
                    src={product.image}
                    alt={product.alt || product.name}
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                  />
                  {product.trending && (
                    <div className="absolute top-6 left-6 bg-brand-brown text-brand-cream px-4 py-2 text-[9px] uppercase tracking-[0.3em] font-bold z-20">
                      Signature
                    </div>
                  )}
                  {/* Subtle link overlay */}
                  <div className="absolute inset-0 bg-brand-brown/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </div>
                
                <div className="flex justify-between items-baseline mb-4">
                  <h3 className="text-3xl font-serif text-brand-brown group-hover:text-brand-bronze transition-colors duration-700">
                    {product.name}
                  </h3>
                  <span className="text-[12px] font-bold text-brand-bronze uppercase tracking-widest">
                    {product.price}
                  </span>
                </div>
                
                <p className="text-brand-brown/40 text-base font-light leading-relaxed mb-8 max-w-[90%]">
                  {product.description}
                </p>
                
                <a
                  href={`https://wa.me/${SHOP_DATA.phone}?text=Olá! Gostaria de mais informações sobre o ${product.name}.`}
                  target="_blank"
                  rel="no-referrer"
                  className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold text-brand-brown/30 group-hover:text-brand-bronze transition-all duration-500"
                >
                  <span className="w-8 h-[1px] bg-current"></span>
                  Inquiry
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-40 text-center">
            <a 
              href={`https://wa.me/${SHOP_DATA.phone}`}
              className="px-20 py-8 border border-brand-brown/10 text-brand-brown text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-brand-brown hover:text-brand-cream transition-all duration-1000 rounded-full inline-block"
            >
              Consultar Catálogo Integral
            </a>
        </div>
      </div>
    </section>
  );
}
