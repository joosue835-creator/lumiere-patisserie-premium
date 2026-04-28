import { Clock, CreditCard, Truck } from 'lucide-react';
import { motion } from 'motion/react';

const INFO = [
  {
    icon: Clock,
    title: "Prazos",
    desc: "Encomendas com 48h de antecedência. Projetos Couture exigem 7 dias."
  },
  {
    icon: CreditCard,
    title: "Pagamento",
    desc: "Pix, Cartão de Crédito e Faturamento para eventos corporativos."
  },
  {
    icon: Truck,
    title: "Entrega",
    desc: "Logística climatizada para toda Grande São Paulo e Alphaville."
  }
];

export default function Logistics() {
  return (
    <section className="py-20 bg-brand-beige border-y border-brand-brown/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
          {INFO.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 1 }}
              className="flex items-center gap-8 group"
            >
              <div className="w-10 h-10 flex items-center justify-center text-brand-bronze group-hover:text-brand-brown transition-colors duration-500 shrink-0">
                <item.icon size={22} strokeWidth={1.5} />
              </div>
              <div className="space-y-1">
                <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-brown">{item.title}</h4>
                <p className="text-[12px] text-brand-brown/40 font-light leading-tight uppercase tracking-widest">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
