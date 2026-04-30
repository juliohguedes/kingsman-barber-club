import type {
  BookingBarberOption,
  BookingPeriodOption,
  BookingServiceOption,
} from "@/types/booking";

export const bookingServices: BookingServiceOption[] = [
  {
    value: "Corte Premium",
    label: "Corte Premium",
    duration: "45 min",
    detail: "Visagismo, corte e finalização",
  },
  {
    value: "Barba Completa",
    label: "Barba Completa",
    duration: "40 min",
    detail: "Toalha quente, navalha e hidratação",
  },
  {
    value: "Combo Executivo",
    label: "Combo Executivo",
    duration: "75 min",
    detail: "Corte, barba e acabamento",
  },
  {
    value: "Acabamento",
    label: "Acabamento",
    duration: "20 min",
    detail: "Nuca, costeletas e contornos",
  },
  {
    value: "Hidratação Capilar",
    label: "Hidratação Capilar",
    duration: "30 min",
    detail: "Tratamento masculino premium",
  },
];

export const bookingBarbers: BookingBarberOption[] = [
  {
    value: "Rafael Costa",
    label: "Rafael Costa",
    role: "Master barber",
    specialty: "Corte premium e visagismo",
  },
  {
    value: "Diego Martins",
    label: "Diego Martins",
    role: "Especialista em barba",
    specialty: "Barba completa e navalha",
  },
  {
    value: "André Vieira",
    label: "André Vieira",
    role: "Fade & textura",
    specialty: "Degradê, textura e corte moderno",
  },
];

export const bookingPeriods: BookingPeriodOption[] = [
  {
    value: "manha",
    label: "Manhã",
    window: "09h às 12h",
  },
  {
    value: "tarde",
    label: "Tarde",
    window: "12h às 18h",
  },
  {
    value: "noite",
    label: "Noite",
    window: "18h às 20h",
  },
];
