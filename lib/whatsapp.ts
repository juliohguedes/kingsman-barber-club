import { siteConfig } from "@/constants/site";
import type { BookingLead } from "@/types/booking";

type WhatsAppOptions = {
  phone?: string;
  message?: string;
};

export function createWhatsAppLink({
  phone = siteConfig.whatsappNumber,
  message = siteConfig.whatsappMessage,
}: WhatsAppOptions = {}) {
  const digitsOnly = phone.replace(/\D/g, "");
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export function createBookingWhatsAppMessage({
  fullName,
  service,
  barber,
  desiredDate,
  period,
  notes,
}: BookingLead) {
  const cleanNotes = notes?.trim() || "Sem observações.";

  return [
    "Olá, gostaria de agendar um horário.",
    "",
    `Nome: ${fullName.trim()}`,
    `Serviço: ${service}`,
    `Barbeiro: ${barber}`,
    `Dia desejado: ${desiredDate}`,
    `Período: ${period}`,
    `Observações: ${cleanNotes}`,
  ].join("\n");
}
