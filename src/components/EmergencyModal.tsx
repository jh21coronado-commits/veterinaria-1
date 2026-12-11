import { useEffect } from 'react';
import { buildWhatsAppUrl, CLINIC_CONTACT } from '../data/clinicData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EmergencyModal({ isOpen, onClose }: EmergencyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const urgentWhatsAppUrl = buildWhatsAppUrl(
    'URGENCIA Sanimal, necesito atención inmediata para mi mascota.'
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      className="fixed inset-0 z-50 bg-on-surface/75 backdrop-blur-xs flex items-center justify-center p-gutter-md"
      onClick={onClose}
    >
      <div
        className="bg-surface rounded-xl shadow-organic-lg max-w-lg w-full max-h-[90vh] overflow-y-auto p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-12 h-12 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                emergency
              </span>
            </div>
            <div>
              <h2 id="emergency-modal-title" className="font-headline text-title-lg sm:text-headline-md text-on-surface">
                Urgencias 24 Horas
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                Chía, Cundinamarca • Llamada previa en horario nocturno
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de urgencias"
            className="w-11 h-11 rounded-full bg-surface-ice text-on-surface-variant hover:text-on-surface flex items-center justify-center shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p className="font-body text-body-md text-on-surface-variant">
          Para urgencias en horario nocturno, domingos o festivos, comunícate antes de venir para preparar el ingreso inmediato de tu mascota.
        </p>

        <div className="bg-surface-ice rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
          <p className="font-title text-title-md text-on-surface">{CLINIC_CONTACT.addressShort}</p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Cerca del Colegio Nacional Diversificado, Chía
          </p>
          <p className="font-body text-body-sm text-primary tabular-nums pt-gutter-xs">
            Celular / WhatsApp: {CLINIC_CONTACT.whatsappDisplay} · Fijo: {CLINIC_CONTACT.landlineDisplay}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-gutter-sm">
          <a
            href={`tel:+${CLINIC_CONTACT.whatsappNumber}`}
            className="w-full flex-1 min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-accent text-on-accent font-label text-label-lg shadow-organic hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              call
            </span>
            <span>Llamar ahora</span>
          </a>

          <a
            href={urgentWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex-1 min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-soft transition-colors whitespace-nowrap"
          >
            <WhatsAppIcon />
            <span>WhatsApp Urgencias</span>
          </a>
        </div>
      </div>
    </div>
  );
}
