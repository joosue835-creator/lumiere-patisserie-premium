export const SHOP_DATA = {
  name: "Lumière Pâtisserie",
  phone: "5511999999999",
  instagram: "@lumierepatisserie",
  address: "Jardins, São Paulo",
  hours: "Ter - Sáb: 10h às 19h",
};

export const CATEGORIES = [
  { id: "couture", name: "Bolos Couture", description: "Criações sob medida para momentos memoráveis." },
  { id: "signature", name: "Coleção Signature", description: "Receitas atemporais refinadas à perfeição." },
  { id: "petite", name: "Petite Pâtisserie", description: "Pequenos momentos de doçura individual." },
];

export const PRODUCTS = [
  {
    id: 1,
    categoryId: "couture",
    name: "The Grand Marriage",
    description: "Baunilha pura, frutas vermelhas silvestres e toques de ouro 24k.",
    price: "A partir de R$ 850",
    image: "/images/wedding-cake.png",
    alt: "Bolo de casamento branco minimalista de três andares com detalhes em ouro",
    trending: true
  },
  {
    id: 2,
    categoryId: "signature",
    name: "Velvet Noire",
    description: "Red velvet intenso, frosting de cream cheese artesanal e pétalas de rosa cristalizadas.",
    price: "R$ 240",
    image: "/images/red-velvet.png",
    alt: "Fatia elegante de bolo red velvet com cobertura aveludada",
    trending: true
  },
  {
    id: 3,
    categoryId: "petite",
    name: "Cacao Intenso",
    description: "Ganache de chocolate belga em três camadas, massa de cacau 70%.",
    price: "R$ 32",
    image: "/images/chocolate-cake.png",
    alt: "Fatia rica de bolo de chocolate com camadas aveludadas",
    trending: false
  },
  {
    id: 4,
    categoryId: "petite",
    name: "Le Coffret Macarons",
    description: "Seleção artesanal de 6 macarons franceses sazonais.",
    price: "R$ 78",
    image: "/images/macarons.png",
    alt: "Caixa de macarons artesanais em tons pastel",
    trending: true
  },
  {
    id: 5,
    categoryId: "couture",
    name: "Jardim Botânico",
    description: "Design rústico orgânico com flores naturais e buttercream de merengue suíço.",
    price: "A partir de R$ 420",
    image: "/images/botanical-cake.png",
    alt: "Bolo inspirado na natureza com flores frescas comestíveis",
    trending: false
  },
  {
    id: 6,
    categoryId: "petite",
    name: "Brownie Fleur de Sel",
    description: "Brownie denso de chocolate amargo com caramelo salgado feito na casa.",
    price: "R$ 18",
    image: "/images/brownie.png",
    alt: "Brownie com flor de sal e fios de caramelo",
    trending: false
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sophia Lorenza",
    text: "A estética só foi superada pelo sabor. Pura arte em forma de bolo.",
    rating: 5
  },
  {
    id: 2,
    name: "Julian Brooks",
    text: "Sem dúvida, a melhor experiência de pâtisserie que já tive no Brasil.",
    rating: 5
  },
  {
    id: 3,
    name: "Elena Rossi",
    text: "Uma atenção aos detalhes que você só encontra no coração de Paris.",
    rating: 5
  }
];

export const STEPS = [
  { title: "Seleção", description: "Explore nossas coleções sazonais curadas." },
  { title: "Consultoria", description: "Personalize os detalhes com nosso chef principal." },
  { title: "Confirmação", description: "Reserve sua data com um agendamento simples." },
  { title: "Experiência", description: "Retirada ou entrega climatizada com total cuidado." },
];

export const GALLERY = [
  { id: 1, category: "Eventos", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop", alt: "Mesa de doces luxuosa" },
  { id: 2, category: "Atelier", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop", alt: "Chef trabalhando" },
  { id: 3, category: "Modernismo", image: "/images/wedding-cake.png", alt: "Detalhe de bolo" },
  { id: 4, category: "Detalhes", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800&auto=format&fit=crop", alt: "Doces finos" },
  { id: 5, category: "Sazonal", image: "/images/macarons.png", alt: "Exposição de macarons" },
  { id: 6, category: "Identidade", image: "/images/hero.png", alt: "Estética da loja" },
];

