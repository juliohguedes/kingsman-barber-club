"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Crown,
  MessageCircleMore,
  PenLine,
  Scissors,
  Sparkles,
  User,
  UserRoundCheck,
} from "lucide-react";

import { BookingChoiceButton } from "@/components/booking/booking-choice-button";
import {
  bookingBarbers,
  bookingPeriods,
  bookingServices,
} from "@/constants/booking";
import { cn } from "@/lib/utils";
import {
  createBookingWhatsAppMessage,
  createWhatsAppLink,
} from "@/lib/whatsapp";
import type { BookingPeriodValue } from "@/types/booking";
import type {
  BookingBarberOption,
  BookingServiceOption,
} from "@/types/booking";

type BookingFormValues = {
  fullName: string;
  service: string;
  barber: string;
  desiredDate: string;
  period: BookingPeriodValue | "";
  notes: string;
};

type BookingField = keyof BookingFormValues;
type BookingErrors = Partial<Record<BookingField, string>>;

const initialValues: BookingFormValues = {
  fullName: "",
  service: "",
  barber: "",
  desiredDate: "",
  period: "",
  notes: "",
};

const bookingFieldOrder: BookingField[] = [
  "fullName",
  "service",
  "barber",
  "desiredDate",
  "period",
];

const serviceIcons = [Scissors, Sparkles, Crown, ClipboardCheck, CheckCircle2];

function getTodayInputValue() {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);

  return localDate.toISOString().slice(0, 10);
}

function formatDateForMessage(value: string) {
  const [year, month, day] = value.split("-");

  if (!year || !month || !day) {
    return value;
  }

  return `${day}/${month}/${year}`;
}

function validateBookingForm(
  values: BookingFormValues,
  today: string
): BookingErrors {
  const errors: BookingErrors = {};
  const nameParts = values.fullName.trim().split(/\s+/).filter(Boolean);

  if (!values.fullName.trim()) {
    errors.fullName = "Informe seu nome completo.";
  } else if (nameParts.length < 2) {
    errors.fullName = "Inclua nome e sobrenome.";
  }

  if (!values.service) {
    errors.service = "Escolha o serviço desejado.";
  }

  if (!values.barber) {
    errors.barber = "Escolha o barbeiro.";
  }

  if (!values.desiredDate) {
    errors.desiredDate = "Escolha o dia desejado.";
  } else if (today && values.desiredDate < today) {
    errors.desiredDate = "Escolha hoje ou uma data futura.";
  }

  if (!values.period) {
    errors.period = "Escolha o período.";
  }

  return errors;
}

type BookingFormProps = {
  barbers?: BookingBarberOption[];
  services?: BookingServiceOption[];
  whatsappNumber?: string;
};

export function BookingForm({
  barbers = bookingBarbers,
  services = bookingServices,
  whatsappNumber,
}: BookingFormProps) {
  const [values, setValues] = useState<BookingFormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<BookingField, boolean>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState("");
  const today = useMemo(() => getTodayInputValue(), []);

  const errors = useMemo(
    () => validateBookingForm(values, today),
    [today, values]
  );
  const isReady = Object.keys(errors).length === 0;
  const remainingFields = Object.keys(errors).length;
  const selectedService = services.find(
    (service) => service.value === values.service
  );
  const selectedBarber = barbers.find(
    (barber) => barber.value === values.barber
  );
  const selectedPeriod = bookingPeriods.find(
    (period) => period.value === values.period
  );

  function updateValue<Field extends BookingField>(
    field: Field,
    value: BookingFormValues[Field]
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    setStatus("");
  }

  function markTouched(field: BookingField) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function getFieldError(field: BookingField) {
    return submitted || touched[field] ? errors[field] : undefined;
  }

  function focusFirstInvalidField(nextErrors: BookingErrors) {
    const firstInvalidField = bookingFieldOrder.find(
      (field) => nextErrors[field]
    );

    if (!firstInvalidField) {
      return;
    }

    const target = document.querySelector<HTMLElement>(
      `[data-booking-field="${firstInvalidField}"]`
    );

    target?.scrollIntoView({ behavior: "smooth", block: "center" });
    target?.focus({ preventScroll: true });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    const nextErrors = validateBookingForm(values, today);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalidField(nextErrors);
      setStatus("Revise os campos destacados para enviar pelo WhatsApp.");
      return;
    }

    const message = createBookingWhatsAppMessage({
      fullName: values.fullName,
      service: values.service,
      barber: values.barber,
      desiredDate: formatDateForMessage(values.desiredDate),
      period: selectedPeriod?.label ?? values.period,
      notes: values.notes,
    });

    fetch("/api/appointments", {
      body: JSON.stringify({
        customer_name: values.fullName,
        service: values.service,
        barber: values.barber,
        desired_date: values.desiredDate,
        period: selectedPeriod?.label ?? values.period,
        notes: values.notes,
      }),
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
    }).catch(() => null);

    window.open(
      createWhatsAppLink({ message, phone: whatsappNumber }),
      "_blank",
      "noopener,noreferrer"
    );
    setStatus("WhatsApp aberto com a pré-reserva organizada.");
  }

  return (
    <form
      className="relative overflow-hidden rounded-lg border border-primary/40 bg-[linear-gradient(145deg,rgba(196,122,69,0.16),rgba(17,16,14,0.96)_36%,rgba(7,7,6,0.98))] p-4 shadow-[0_32px_110px_rgba(0,0,0,0.34)] sm:p-6 lg:p-8"
      onSubmit={handleSubmit}
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent" />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.12fr)_minmax(320px,0.58fr)]">
        <div className="min-w-0">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-lg border border-primary/35 bg-primary/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <MessageCircleMore aria-hidden="true" className="size-4" />
              Pré-reserva
            </span>
            <span className="rounded-lg border border-border bg-black/24 px-3 py-2 text-xs font-bold text-muted-foreground">
              Resposta rápida via WhatsApp
            </span>
          </div>

          <div className="grid gap-5">
            <div>
              <label
                className="mb-2 flex items-center gap-2 text-sm font-bold text-foreground"
                htmlFor="booking-full-name"
              >
                <User aria-hidden="true" className="size-4 text-primary" />
                Nome completo
              </label>
              <input
                autoComplete="name"
                className={cn(
                  "h-14 w-full rounded-lg border bg-black/28 px-4 text-base font-medium text-foreground transition placeholder:text-muted-foreground/65 focus:outline-none focus:ring-3 focus:ring-ring/45",
                  getFieldError("fullName")
                    ? "border-destructive/80"
                    : "border-border focus:border-primary/70"
                )}
                data-booking-field="fullName"
                id="booking-full-name"
                name="fullName"
                onBlur={() => markTouched("fullName")}
                onChange={(event) =>
                  updateValue("fullName", event.target.value)
                }
                placeholder="Ex: Henrique Almeida"
                value={values.fullName}
              />
              <FieldError message={getFieldError("fullName")} />
            </div>

            <fieldset>
              <legend className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
                <Scissors aria-hidden="true" className="size-4 text-primary" />
                Serviço desejado
              </legend>
              <div className="grid gap-3 md:grid-cols-2">
                {services.map((service, index) => {
                  const Icon = serviceIcons[index] ?? Scissors;

                  return (
                    <BookingChoiceButton
                      data-booking-field="service"
                      description={service.detail}
                      icon={<Icon aria-hidden="true" className="size-4" />}
                      key={service.value}
                      meta={service.duration}
                      onClick={() => {
                        updateValue("service", service.value);
                        markTouched("service");
                      }}
                      selected={values.service === service.value}
                      title={service.label}
                    />
                  );
                })}
              </div>
              <FieldError message={getFieldError("service")} />
            </fieldset>

            <fieldset>
              <legend className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
                <UserRoundCheck
                  aria-hidden="true"
                  className="size-4 text-primary"
                />
                Escolha do barbeiro
              </legend>
              <div className="grid gap-3 lg:grid-cols-3">
                {barbers.map((barber) => (
                  <BookingChoiceButton
                    className="min-h-32"
                    data-booking-field="barber"
                    description={barber.specialty}
                    eyebrow={barber.role}
                    key={barber.value}
                    onClick={() => {
                      updateValue("barber", barber.value);
                      markTouched("barber");
                    }}
                    selected={values.barber === barber.value}
                    title={barber.label}
                  />
                ))}
              </div>
              <FieldError message={getFieldError("barber")} />
            </fieldset>

            <div className="grid gap-5 lg:grid-cols-[0.82fr_1fr]">
              <div>
                <label
                  className="mb-2 flex items-center gap-2 text-sm font-bold text-foreground"
                  htmlFor="booking-date"
                >
                  <CalendarDays
                    aria-hidden="true"
                    className="size-4 text-primary"
                  />
                  Dia desejado
                </label>
                <input
                  className={cn(
                    "h-14 w-full rounded-lg border bg-black/28 px-4 text-base font-medium text-foreground [color-scheme:dark] transition focus:outline-none focus:ring-3 focus:ring-ring/45",
                    getFieldError("desiredDate")
                      ? "border-destructive/80"
                      : "border-border focus:border-primary/70"
                  )}
                  data-booking-field="desiredDate"
                  id="booking-date"
                  min={today || undefined}
                  name="desiredDate"
                  onBlur={() => markTouched("desiredDate")}
                  onChange={(event) =>
                    updateValue("desiredDate", event.target.value)
                  }
                  type="date"
                  value={values.desiredDate}
                />
                <FieldError message={getFieldError("desiredDate")} />
              </div>

              <fieldset>
                <legend className="mb-2 flex items-center gap-2 text-sm font-bold text-foreground">
                  <Clock3 aria-hidden="true" className="size-4 text-primary" />
                  Período desejado
                </legend>
                <div className="grid gap-2 sm:grid-cols-3">
                  {bookingPeriods.map((period) => (
                    <button
                      aria-pressed={values.period === period.value}
                      className={cn(
                        "min-h-14 rounded-lg border px-3 py-3 text-left transition duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        values.period === period.value
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-black/24 hover:border-primary/55 hover:bg-primary/10"
                      )}
                      data-booking-field="period"
                      key={period.value}
                      onClick={() => {
                        updateValue("period", period.value);
                        markTouched("period");
                      }}
                      type="button"
                    >
                      <span className="block font-heading text-xl font-semibold leading-none">
                        {period.label}
                      </span>
                      <span
                        className={cn(
                          "mt-1 block text-xs font-bold",
                          values.period === period.value
                            ? "text-primary-foreground/75"
                            : "text-muted-foreground"
                        )}
                      >
                        {period.window}
                      </span>
                    </button>
                  ))}
                </div>
                <FieldError message={getFieldError("period")} />
              </fieldset>
            </div>

            <div>
              <label
                className="mb-2 flex items-center gap-2 text-sm font-bold text-foreground"
                htmlFor="booking-notes"
              >
                <PenLine aria-hidden="true" className="size-4 text-primary" />
                Observações opcionais
              </label>
              <textarea
                className="min-h-28 w-full resize-y rounded-lg border border-border bg-black/28 px-4 py-3 text-base font-medium leading-7 text-foreground transition placeholder:text-muted-foreground/65 focus:border-primary/70 focus:outline-none focus:ring-3 focus:ring-ring/45"
                id="booking-notes"
                maxLength={220}
                name="notes"
                onChange={(event) => updateValue("notes", event.target.value)}
                placeholder="Ex: tenho preferência por acabamento mais natural."
                value={values.notes}
              />
              <p className="mt-2 text-xs font-medium text-muted-foreground">
                {values.notes.length}/220 caracteres
              </p>
            </div>
          </div>
        </div>

        <aside className="flex min-w-0 flex-col rounded-lg border border-border bg-black/28 p-5 lg:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-lg border border-primary/45 bg-primary/10 text-primary">
              <ClipboardCheck aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Resumo da reserva
              </p>
              <h3 className="mt-2 font-heading text-3xl font-semibold leading-none text-foreground">
                Pedido pronto para confirmação.
              </h3>
            </div>
          </div>

          <dl className="mt-7 grid gap-3">
            <SummaryItem label="Nome" value={values.fullName || "Aguardando"} />
            <SummaryItem
              label="Serviço"
              value={selectedService?.label ?? "Aguardando"}
            />
            <SummaryItem
              label="Barbeiro"
              value={selectedBarber?.label ?? "Aguardando"}
            />
            <SummaryItem
              label="Dia"
              value={
                values.desiredDate
                  ? formatDateForMessage(values.desiredDate)
                  : "Aguardando"
              }
            />
            <SummaryItem
              label="Período"
              value={selectedPeriod?.label ?? "Aguardando"}
            />
          </dl>

          <div className="mt-6 rounded-lg border border-primary/30 bg-primary/10 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2
                aria-hidden="true"
                className={cn(
                  "mt-0.5 size-5 shrink-0",
                  isReady ? "text-primary" : "text-muted-foreground"
                )}
              />
              <p className="text-sm leading-6 text-muted-foreground">
                {isReady
                  ? "Tudo certo para abrir o WhatsApp com a mensagem profissional."
                  : `${remainingFields} ${
                      remainingFields === 1 ? "campo restante" : "campos restantes"
                    } para gerar a mensagem.`}
              </p>
            </div>
          </div>

          <div className="mt-auto pt-6">
            <button
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-lg border border-primary bg-primary px-5 text-sm font-bold text-primary-foreground shadow-[0_22px_65px_rgba(196,122,69,0.26)] transition duration-200 hover:-translate-y-0.5 hover:bg-copper-soft focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              type="submit"
            >
              <CalendarDays aria-hidden="true" className="size-4" />
              Agendar horário
            </button>
            {status && (
              <p
                aria-live="polite"
                className={cn(
                  "mt-3 text-center text-sm font-medium leading-6",
                  isReady ? "text-primary" : "text-destructive"
                )}
              >
                {status}
              </p>
            )}
          </div>
        </aside>
      </div>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm font-medium text-destructive">{message}</p>;
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-background/38 p-3">
      <dt className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 break-words font-heading text-xl font-semibold leading-tight text-foreground">
        {value}
      </dd>
    </div>
  );
}
