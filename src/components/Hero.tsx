import { motion } from 'motion/react';
import { SHOP_DATA } from '../constants';
import SafeImage from './SafeImage';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-brand-cream">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-2/3 h-full opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-l from-brand-bronze/20 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-10">
        
        {/* Text Area */}
        <div className="w-full lg:w-1/2 pt-20 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-reveal mb-8">
              <motion.span 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-[11px] uppercase tracking-[0.5em] font-bold text-brand-bronze block"
              >
                Atelier de Alta Confeitaria • Est. 2022
              </motion.span>
            </div>

            <div className="text-reveal mb-10">
              <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="text-7xl md:text-8xl lg:text-[10rem] font-serif text-brand-brown leading-[0.85]"
              >
                Pâtisserie <br />
                <span className="serif-italic text-brand-bronze">
                  Couture.
                </span>
              </motion.h1>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="max-w-md text-brand-brown/50 text-base md:text-lg font-light leading-relaxed mb-14"
            >
              Criações esculpidas à mão onde a tradição francesa encontra o minimalismo contemporâneo para celebrar seus momentos mais íntimos.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex flex-col sm:flex-row items-start gap-12"
            >
              <a
                href="#cardapio"
                className="group flex items-center gap-6 text-xs uppercase tracking-[0.3em] font-bold text-brand-brown"
              >
                <div className="w-16 h-16 rounded-full border border-brand-brown/10 flex items-center justify-center group-hover:bg-brand-brown group-hover:text-brand-cream transition-all duration-700">
                  <div className="w-2 h-2 bg-current rounded-full"></div>
                </div>
                Coleção 2024
              </a>
              
              <a
                href={`https://wa.me/${SHOP_DATA.phone}`}
                className="text-xs uppercase tracking-[0.3em] font-bold text-brand-bronze border-b border-brand-bronze/20 pb-2 hover:border-brand-bronze transition-all duration-500 self-center"
              >
                Private Booking
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Hero Image Grid Area */}
        <div className="w-full lg:w-1/2 relative h-[550px] lg:h-[800px]">
          {/* Main Large Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 aspect-[3/4] z-10"
          >
            <SafeImage
              src="/images/hero.png"
              alt="Alta Confeitaria"
              className="w-full h-full object-cover rounded-[0.2rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)]"
            />
          </motion.div>

          {/* Secondary Floating Image 1 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -top-10 -right-10 w-1/2 aspect-square z-20"
          >
            <SafeImage
              src="/images/red-velvet.png"
              alt="Detail"
              className="w-full h-full object-cover rounded-[0.2rem] shadow-2xl border-[12px] border-brand-cream"
            />
          </motion.div>

          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 1.2, type: "spring" }}
            className="absolute bottom-0 right-0 z-30 bg-brand-brown text-brand-cream p-12 rounded-full shadow-2xl aspect-square flex flex-col items-center justify-center"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-center leading-relaxed">Reserva de <br/> Datas <br/> Aberta</span>
          </motion.div>
        </div>

      </div>

      {/* Side Label */}
      <div className="absolute right-10 bottom-10 hidden xl:block uppercase tracking-[0.5em] text-[10px] origin-top-right rotate-90 text-brand-brown/20 select-none">
        Pâtisserie de Luxe
      </div>
    </section>
  );
}
