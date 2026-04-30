export type BookingServiceOption = {
  value: string;
  label: string;
  duration: string;
  detail: string;
};

export type BookingBarberOption = {
  value: string;
  label: string;
  role: string;
  specialty: string;
};

export type BookingPeriodValue = "manha" | "tarde" | "noite";

export type BookingPeriodOption = {
  value: BookingPeriodValue;
  label: string;
  window: string;
};

export type BookingLead = {
  fullName: string;
  service: string;
  barber: string;
  desiredDate: string;
  period: string;
  notes?: string;
};
