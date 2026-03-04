export type BadgeType = "new" | "low-km" | "best-offer" | "used" | "featured" | "sale";

export const badgeConfig: Record<
  BadgeType,
  { label: string; className: string }
> = {
  new: { label: "Novo", className: "bg-emerald-500 text-white" },
  "low-km": { label: "Baixa KM", className: "bg-violet-500 text-white" },
  "best-offer": { label: "Melhor Oferta", className: "bg-sky-400 text-white" },
  used: { label: "Usado", className: "bg-zinc-500 text-white" },
  featured: { label: "Destaque", className: "bg-amber-400 text-zinc-900" },
  sale: { label: "Oferta", className: "bg-amber-400 text-zinc-900" },
};

export interface Vehicle {
  image: string;
  make: string;
  model: string;
  year: number;
  price: string;
  mileage: string;
  transmission: string;
  fuel?: string;
  location: string;
  badge?: BadgeType;
}

export const carListings: Vehicle[] = [
  {
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
    make: "Audi",
    model: "R8",
    year: 2023,
    price: "R$ 520.000",
    mileage: "6.000 km",
    transmission: "Automático",
    fuel: "Gasolina",
    location: "São Paulo",
    badge: "new",
  },
  {
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop",
    make: "Toyota",
    model: "Corolla",
    year: 2022,
    price: "R$ 145.000",
    mileage: "18.000 km",
    transmission: "Automático",
    fuel: "Flex",
    location: "Rio de Janeiro",
    badge: "low-km",
  },
  {
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400&h=300&fit=crop",
    make: "Honda",
    model: "Civic",
    year: 2021,
    price: "R$ 128.000",
    mileage: "35.000 km",
    transmission: "Automático",
    fuel: "Flex",
    location: "Belo Horizonte",
    badge: "best-offer",
  },
  {
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop",
    make: "Ford",
    model: "Ka Sedan",
    year: 2019,
    price: "R$ 52.000",
    mileage: "55.000 km",
    transmission: "Manual",
    fuel: "Flex",
    location: "Curitiba",
    badge: "used",
  },
  {
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=300&fit=crop",
    make: "Ford",
    model: "Ranger",
    year: 2023,
    price: "R$ 285.000",
    mileage: "8.000 km",
    transmission: "Automático",
    fuel: "Diesel",
    location: "Porto Alegre",
    badge: "featured",
  },
  {
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop",
    make: "Jeep",
    model: "Renegade",
    year: 2022,
    price: "R$ 118.000",
    mileage: "22.000 km",
    transmission: "Automático",
    fuel: "Flex",
    location: "São Paulo",
    badge: "sale",
  },
];

export const trendingVehicles: Vehicle[] = [
  {
    image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=400&h=300&fit=crop",
    make: "Honda",
    model: "Civic",
    year: 2023,
    price: "R$ 165.000",
    mileage: "5.000 km",
    transmission: "Automático",
    fuel: "Flex",
    location: "São Paulo",
    badge: "new",
  },
  {
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400&h=300&fit=crop",
    make: "BMW",
    model: "i3",
    year: 2022,
    price: "R$ 195.000",
    mileage: "12.000 km",
    transmission: "Automático",
    fuel: "Elétrico",
    location: "Rio de Janeiro",
    badge: "low-km",
  },
  {
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop",
    make: "Tesla",
    model: "Model 3",
    year: 2023,
    price: "R$ 320.000",
    mileage: "10.000 km",
    transmission: "Automático",
    fuel: "Elétrico",
    location: "São Paulo",
    badge: "best-offer",
  },
  {
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop",
    make: "Volkswagen",
    model: "T-Cross",
    year: 2021,
    price: "R$ 98.000",
    mileage: "40.000 km",
    transmission: "Automático",
    fuel: "Flex",
    location: "Belo Horizonte",
    badge: "sale",
  },
];

export const browseTypes = [
  { id: "sedan", label: "Sedan", icon: "🚗" },
  { id: "suv", label: "SUV", icon: "🚙" },
  { id: "coupe", label: "Coupe", icon: "🏎️" },
  { id: "hatch", label: "Hatch", icon: "🚗" },
  { id: "pickup", label: "Pick-up", icon: "🛻" },
];

export const brands = [
  { name: "BMW", logo: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=80&h=80&fit=crop" },
  { name: "Mercedes", logo: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=80&h=80&fit=crop" },
  { name: "Audi", logo: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=80&h=80&fit=crop" },
  { name: "Tesla", logo: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=80&h=80&fit=crop" },
  { name: "Volvo", logo: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=80&h=80&fit=crop" },
];

export const reviews = [
  {
    text: "Excelente plataforma! Encontrei meu carro ideal em poucos dias. Atendimento e transparência do início ao fim.",
    name: "Maria Silva",
    avatar: "https://i.pravatar.cc/80?img=1",
    rating: 5,
  },
  {
    text: "Processo de venda muito simples. Recomendo a todos que querem comprar ou vender seminovos.",
    name: "João Santos",
    avatar: "https://i.pravatar.cc/80?img=2",
    rating: 5,
  },
  {
    text: "Melhor site de seminovos que já usei. Filtros precisos e anúncios confiáveis.",
    name: "Ana Oliveira",
    avatar: "https://i.pravatar.cc/80?img=3",
    rating: 5,
  },
];

export const newsArticles = [
  {
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=250&fit=crop",
    title: "Tendências do mercado de seminovos em 2024",
    excerpt: "Entenda como os preços e a demanda estão se comportando neste ano.",
  },
  {
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=250&fit=crop",
    title: "Como escolher o carro ideal para sua família",
    excerpt: "Dicas práticas para acertar na compra do próximo veículo.",
  },
  {
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=400&h=250&fit=crop",
    title: "Carros elétricos: vale a pena comprar seminovo?",
    excerpt: "Análise de custo-benefício e onde encontrar as melhores ofertas.",
  },
];
