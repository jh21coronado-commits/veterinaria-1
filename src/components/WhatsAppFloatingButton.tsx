import { buildWhatsAppUrl } from '../data/clinicData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppFloatingButton() {
  const floatingUrl = buildWhatsAppUrl(
    'Hola Clínica Veterinaria Sanimal, quisiera agendar o consultar un servicio.'
  );

  return (
    <a
      href={floatingUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp con Clínica Veterinaria Sanimal"
      className="fixed bottom-4 right-4 sm:bottom-gutter-lg sm:right-gutter-lg z-40 inline-flex items-center justify-center gap-gutter-sm w-14 h-14 sm:w-auto sm:h-auto sm:px-gutter-lg sm:py-gutter-md rounded-full bg-primary text-on-primary shadow-organic-lg hover:bg-primary-soft hover:-translate-y-1 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <WhatsAppIcon className="w-6 h-6 fill-current shrink-0 text-accent" />
      <span className="hidden sm:inline font-label text-label-lg">WhatsApp</span>
    </a>
  );
}
