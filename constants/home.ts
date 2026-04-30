import type {
  BarberProfile,
  BookingFlowStep,
  Differential,
  GalleryItem,
  PremiumService,
  Testimonial,
} from "@/types/home";

export const premiumServices: PremiumService[] = [
  {
    title: "Corte premium",
    description:
      "Consultoria de estilo, técnica precisa e finalização impecável para valorizar formato de rosto, rotina e presença.",
    duration: "45 min",
    price: "A partir de R$ 95",
    detail: "Visagismo + acabamento em navalha",
  },
  {
    title: "Barba completa",
    description:
      "Ritual com toalha quente, desenho personalizado, alinhamento com navalha e hidratação para conforto absoluto.",
    duration: "40 min",
    price: "A partir de R$ 75",
    detail: "Toalha quente + óleos essenciais",
  },
  {
    title: "Combo executivo",
    description:
      "Corte, barba e acabamento em uma experiência reservada para quem precisa sair pronto para qualquer ocasião.",
    duration: "75 min",
    price: "A partir de R$ 155",
    detail: "Experiência completa Kingsman",
  },
  {
    title: "Acabamento",
    description:
      "Nuca, costeletas, contornos e limpeza visual para manter o corte com aparência recém-feita por mais tempo.",
    duration: "20 min",
    price: "A partir de R$ 45",
    detail: "Precisão nos contornos",
  },
  {
    title: "Hidratação capilar",
    description:
      "Tratamento masculino para textura, brilho e controle, ideal para cabelo ressecado ou finalização de alto padrão.",
    duration: "30 min",
    price: "A partir de R$ 65",
    detail: "Tratamento + finalização premium",
  },
];

export const barbers: BarberProfile[] = [
  {
    name: "Rafael Costa",
    role: "Master barber",
    image: "/assets/images/barber-rafael-costa.png",
    experience: "12 anos",
    specialties: ["Visagismo masculino", "Corte clássico", "Finalização executiva"],
    signature: "Precisão técnica para homens que preferem elegância sem excesso.",
  },
  {
    name: "Diego Martins",
    role: "Especialista em barba",
    image: "/assets/images/barber-diego-martins.png",
    experience: "9 anos",
    specialties: ["Barba completa", "Navalha", "Ritual com toalha quente"],
    signature: "Barbas alinhadas com desenho limpo, confortável e natural.",
  },
  {
    name: "André Vieira",
    role: "Fade & textura",
    image: "/assets/images/barber-andre-vieira.png",
    experience: "7 anos",
    specialties: ["Degradê", "Textura", "Corte moderno"],
    signature: "Leitura estética moderna com acabamento de alto impacto.",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    title: "Low fade texturizado",
    category: "Corte premium",
    image: "/assets/images/gallery-low-fade.png",
    span: "tall",
  },
  {
    title: "Barba completa",
    category: "Ritual de barba",
    image: "/assets/images/gallery-beard-ritual.png",
  },
  {
    title: "Finalização executiva",
    category: "Estilo e presença",
    image: "/assets/images/gallery-executive-finish.png",
  },
  {
    title: "Corte na tesoura",
    category: "Clássico premium",
    image: "/assets/images/gallery-scissor-cut.png",
    span: "wide",
  },
  {
    title: "Acabamento de nuca",
    category: "Detalhe de precisão",
    image: "/assets/images/gallery-neckline-detail.png",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Henrique A.",
    role: "Executivo comercial",
    quote:
      "A experiência muda a percepção. Não é só cortar cabelo: é sair com postura de reunião importante.",
    rating: "5.0",
  },
  {
    name: "Marcelo V.",
    role: "Empreendedor",
    quote:
      "Pontualidade, ambiente impecável e uma barba que dura muito mais alinhada. Virou compromisso fixo.",
    rating: "5.0",
  },
  {
    name: "Caio R.",
    role: "Arquiteto",
    quote:
      "O Rafael entendeu meu estilo em poucos minutos. O corte ficou elegante sem parecer forçado.",
    rating: "4.9",
  },
];

export const bookingFlow: BookingFlowStep[] = [
  {
    title: "Escolha o serviço",
    description:
      "Corte, barba, combo ou tratamento entram na reserva com a escolha já clara.",
  },
  {
    title: "Escolha o profissional",
    description:
      "O cliente aponta o barbeiro desejado e a equipe confirma a melhor disponibilidade.",
  },
  {
    title: "Informe dia e período",
    description:
      "Sem calendário pesado: apenas a data preferida e o turno ideal para o atendimento.",
  },
  {
    title: "Confirme no WhatsApp",
    description:
      "A mensagem chega estruturada para a equipe responder e reservar com agilidade.",
  },
];

export const differentials: Differential[] = [
  {
    title: "Atendimento exclusivo",
    description:
      "Tempo reservado, escuta real e experiência sem pressa do início ao fim.",
  },
  {
    title: "Ambiente premium",
    description:
      "Preto fosco, cobre, couro e iluminação quente para comunicar alto padrão.",
  },
  {
    title: "Experiência personalizada",
    description:
      "Cada corte considera rosto, rotina, imagem profissional e manutenção.",
  },
  {
    title: "Pontualidade",
    description:
      "Agenda organizada para quem valoriza tempo tanto quanto aparência.",
  },
  {
    title: "Alto padrão",
    description:
      "Ferramentas, acabamento, atendimento e comunicação com consistência premium.",
  },
];
