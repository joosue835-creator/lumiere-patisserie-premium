import { SHOP_DATA } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-brand-brown text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24 mb-16">
          <div className="md:col-span-1">
            <a href="#" className="flex flex-col mb-8">
              <span className="text-3xl font-serif tracking-tighter">Lumière</span>
              <span className="text-[10px] tracking-[0.3em] uppercase -mt-1 opacity-70">Pâtisserie</span>
            </a>
            <p className="text-white/50 text-sm font-light leading-relaxed">
              Elevando momentos comuns a experiências gastronômicas inesquecíveis através da doçura artesanal.
            </p>
          </div>

          <div>
            <h5 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold mb-8">Empresa</h5>
            <ul className="space-y-4 text-sm text-white/70 font-light">
              <li><a href="#sobre" className="hover:text-brand-gold transition-colors">Nossa História</a></li>
              <li><a href="#cardapio" className="hover:text-brand-gold transition-colors">Cardápio</a></li>
              <li><a href="#processo" className="hover:text-brand-gold transition-colors">Encomendas</a></li>
              <li><a href="#contato" className="hover:text-brand-gold transition-colors">Localização</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold mb-8">Informações</h5>
            <ul className="space-y-4 text-sm text-white/70 font-light">
              <li><a href="#" className="hover:text-brand-gold transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Termos de Serviço</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Prazos e Entregas</a></li>
              <li><a href="#" className="hover:text-brand-gold transition-colors">Cuidados com Bolos</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold mb-8">Newsletter</h5>
            <p className="text-white/60 text-xs mb-6 font-light">Receba novidades e sabores sazonais em primeira mão.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Seu e-mail" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors"
              />
              <button className="absolute right-2 top-2 bg-brand-gold text-brand-brown px-4 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-colors">Ok</button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-[10px] uppercase tracking-widest">
            © 2026 {SHOP_DATA.name}. Todos os direitos reservados.
          </p>
          <div className="flex gap-8">
             <span className="text-white/30 text-[11px] font-medium italic">Handcrafted with passion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
