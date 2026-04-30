import type { NavItem, StatItem } from "@/types/site";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kingsmanbarberclub.com.br";

export const siteConfig = {
  name: "Kingsman Barber Club",
  shortName: "Kingsman",
  position: "Barbearia premium em São Paulo",
  headline: "Estilo, precisão e presença em cada detalhe",
  displayHeadline: "Estilo, precisão e presença em cada detalhe",
  description:
    "Cortes masculinos, barba e rituais de cuidado em uma barbearia premium com atendimento reservado e agendamento inteligente via WhatsApp.",
  displayDescription:
    "Cortes masculinos, barba e rituais de cuidado em uma barbearia premium com atendimento reservado e agendamento inteligente via WhatsApp.",
  ctaLabel: "Agendar horário",
  displayCtaLabel: "Agendar horário",
  url: siteUrl,
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5511999999999",
  whatsappMessage:
    "Olá! Quero agendar um horário na Kingsman Barber Club.",
  email: "contato@kingsmanbarberclub.com.br",
  address: "Av. Paulista, 1811 - São Paulo, SP",
  hours: "Terça a sábado, 09h às 20h",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.%20Paulista%2C%201811%20S%C3%A3o%20Paulo%20SP",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Av.%20Paulista%2C%201811%20S%C3%A3o%20Paulo%20SP&output=embed",
} as const;

export const navItems: NavItem[] = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Barbeiros", href: "#barbeiros" },
  { label: "Agendamento", href: "#agendamento" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#localizacao" },
];

export const heroStats: StatItem[] = [
  { value: "45min", label: "atendimento sem pressa" },
  { value: "4.9", label: "experiência avaliada" },
  { value: "VIP", label: "agenda com hora marcada" },
];
