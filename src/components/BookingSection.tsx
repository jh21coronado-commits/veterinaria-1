import { useEffect, useState, type FormEvent } from 'react';
import {
  buildWhatsAppUrl,
  CLINIC_SERVICES,
  QUICK_TIME_SUGGESTIONS,
  type PetType,
} from '../data/clinicData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface BookingSubmission {
  ownerName: string;
  petName: string;
  petType: PetType;
  service: string;
  preferredTime: string;
  message: string;
  whatsappUrl: string;
  createdAt: string;
}

const PET_OPTIONS: { value: PetType; label: string; icon: string }[] = [
  { value: 'Perro', label: 'Perro', icon: 'pets' },
  { value: 'Gato', label: 'Gato', icon: 'cruelty_free' },
  { value: 'Exótico', label: 'Exótico', icon: 'flutter_dash' },
  { value: 'Animal de granja', label: 'Granja', icon: 'eco' },
];

const STORAGE_KEY = 'sanimal_last_booking_v1';

export function BookingSection({ selectedService, onServiceChange }: BookingSectionProps) {
  const [ownerName, setOwnerName] = useState('');
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState<PetType>('Perro');
  const [preferredTime, setPreferredTime] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<BookingSubmission | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as BookingSubmission;
        if (parsed && parsed.whatsappUrl && parsed.ownerName) {
          setSubmission(parsed);
        }
      }
    } catch {
      // Ignore invalid localStorage data
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanOwner = ownerName.trim();
    const cleanPet = petName.trim();
    const cleanTime = preferredTime.trim();

    if (!cleanOwner || !cleanPet || !cleanTime) {
      setFormError('Por favor completa tu nombre, el nombre de tu mascota y el horario preferido.');
      return;
    }

    setFormError(null);
    setCopied(false);

    const message =
      'Hola Clínica Veterinaria Sanimal, me gustaría agendar una cita:\n' +
      `• Propietario: ${cleanOwner}\n` +
      `• Mascota: ${cleanPet} (${petType})\n` +
      `• Servicio: ${selectedService}\n` +
      `• Fecha y horario preferido: ${cleanTime}`;

    const nextSubmission: BookingSubmission = {
      ownerName: cleanOwner,
      petName: cleanPet,
      petType,
      service: selectedService,
      preferredTime: cleanTime,
      message,
      whatsappUrl: buildWhatsAppUrl(message),
      createdAt: new Date().toLocaleTimeString('es-CO', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setSubmission(nextSubmission);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSubmission));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleCopyMessage = async () => {
    if (!submission) return;
    try {
      await navigator.clipboard.writeText(submission.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleClearSubmission = () => {
    setSubmission(null);
    setCopied(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section id="agendar" className="bg-surface py-section-lg">
      <div className="max-w-5xl mx-auto px-page-margin sm:px-gutter-xl">
        <div className="bg-primary text-on-primary rounded-xl p-gutter-lg sm:p-section-sm shadow-organic-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Columna informativa */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary-soft text-on-primary-soft font-label text-label-sm w-fit">
                Agenda en 1 minuto
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
                Agenda la cita de tu mascota sin esperas
              </h2>
              <p className="font-body text-body-md text-primary-container text-pretty">
                Completa los datos básicos y envía tu solicitud directamente a nuestro WhatsApp oficial (+57 314 4939225) para confirmar disponibilidad inmediata.
              </p>
              <div className="flex items-center gap-gutter-sm pt-gutter-sm">
                <span
                  className="material-symbols-outlined text-accent shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  verified
                </span>
                <span className="font-body text-body-sm text-primary-container">
                  Para urgencias nocturnas, domingos o festivos, llámanos antes de venir.
                </span>
              </div>
            </div>

            {/* Formulario interactivo */}
            <div className="lg:col-span-7 bg-surface text-on-surface rounded-xl p-gutter-lg sm:p-gutter-xl shadow-organic">
              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-on-surface">
                      Nombre del propietario
                    </span>
                    <input
                      type="text"
                      name="ownerName"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Ej. Laura Gómez"
                      className="w-full rounded-lg bg-surface-ice border-0 px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-on-surface">
                      Nombre de la mascota
                    </span>
                    <input
                      type="text"
                      name="petName"
                      required
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      placeholder="Ej. Bruno"
                      className="w-full rounded-lg bg-surface-ice border-0 px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </label>
                </div>

                {/* Selector visual de Tipo de paciente */}
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">Tipo de paciente</span>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-gutter-sm"
                    role="radiogroup"
                    aria-label="Tipo de paciente"
                  >
                    {PET_OPTIONS.map((option) => {
                      const isSelected = petType === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => setPetType(option.value)}
                          className={`min-h-[44px] flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg font-label text-label-sm transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            isSelected
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-ice text-on-surface hover:bg-primary-container'
                          }`}
                        >
                          <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                            {option.icon}
                          </span>
                          <span>{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Servicio deseado */}
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-on-surface">Servicio deseado</span>
                  <select
                    name="service"
                    value={selectedService}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="w-full min-h-[46px] rounded-lg bg-surface-ice border-0 px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {CLINIC_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Fecha y horario preferido */}
                <div className="flex flex-col gap-gutter-xs">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-on-surface">
                      Fecha y horario preferido
                    </span>
                    <div className="relative flex items-center">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined absolute left-gutter-md text-primary pointer-events-none"
                      >
                        schedule
                      </span>
                      <input
                        type="text"
                        name="preferredTime"
                        required
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        placeholder="Ej. Sábado 10:30 AM"
                        className="w-full min-h-[46px] rounded-lg bg-surface-ice border-0 pl-12 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </label>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {QUICK_TIME_SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => setPreferredTime(suggestion)}
                        className="min-h-[40px] px-3.5 py-2 rounded-lg bg-surface-ice text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container font-label text-label-sm transition-colors cursor-pointer"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-lg bg-accent-container text-on-accent-container px-gutter-md py-gutter-sm font-body text-body-sm"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-gutter-xs min-h-[50px] inline-flex items-center justify-center gap-2 w-full px-4 sm:px-gutter-xl py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg shadow-organic hover:-translate-y-0.5 hover:shadow-organic-lg transition-all duration-state-change text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span
                    className="material-symbols-outlined text-title-md sm:text-title-lg shrink-0"
                    aria-hidden="true"
                  >
                    send
                  </span>
                  <span>Confirmar Cita por WhatsApp</span>
                </button>

                {submission && (
                  <div
                    role="status"
                    className="rounded-xl bg-primary-container text-on-primary-container p-gutter-md flex flex-col gap-gutter-sm"
                  >
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <p className="font-body text-body-sm">
                        ¡Listo, <strong>{submission.ownerName}</strong>! Preparamos la solicitud de{' '}
                        <strong>{submission.petName}</strong> ({submission.petType}) para{' '}
                        <strong>{submission.service}</strong> — {submission.preferredTime}.
                      </p>
                      <button
                        type="button"
                        onClick={handleClearSubmission}
                        aria-label="Limpiar confirmación"
                        className="w-9 h-9 rounded-full flex items-center justify-center text-on-primary-container/70 hover:text-on-primary-container shrink-0 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          close
                        </span>
                      </button>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
                      <a
                        href={submission.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-gutter-md py-2.5 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-primary-soft transition-colors whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                        <span>Enviar por WhatsApp ahora</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-gutter-md py-2.5 rounded-full bg-surface text-primary font-label text-label-sm hover:bg-surface-ice transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                          {copied ? 'check' : 'content_copy'}
                        </span>
                        <span>{copied ? 'Mensaje copiado' : 'Copiar mensaje'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
