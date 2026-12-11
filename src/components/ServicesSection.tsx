import { buildWhatsAppUrl, CLINIC_SERVICES } from '../data/clinicData';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  return (
    <section id="servicios" className="bg-surface-ice pb-section-lg pt-gutter-xl">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl">
        <div className="max-w-2xl mx-auto text-center mb-section-sm flex flex-col gap-gutter-md items-center">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Servicios Médicos y de Bienestar Integral
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Acompañamos cada etapa de la vida de tu compañero con respaldo científico, calidez humana y atención personalizada.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {CLINIC_SERVICES.map((service) => (
            <article
              key={service.id}
              className="bg-surface rounded-xl p-gutter-lg shadow-organic flex flex-col justify-between gap-gutter-lg hover:-translate-y-1 transition-transform duration-surface-enter h-full"
            >
              <div className="flex flex-col gap-gutter-md">
                <div
                  className={`w-14 h-14 rounded-lg flex items-center justify-center shrink-0 ${
                    service.isUrgent
                      ? 'bg-accent-container text-on-accent-container'
                      : 'bg-surface-ice text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">{service.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{service.description}</p>
              </div>

              <footer className="flex flex-col gap-gutter-xs">
                <a
                  href={buildWhatsAppUrl(service.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-gutter-xs w-full min-h-[44px] px-gutter-md py-2.5 rounded-full font-label text-label-lg transition-all duration-state-change text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    service.isUrgent
                      ? 'bg-accent text-on-accent hover:opacity-90'
                      : 'bg-surface-ice text-primary hover:bg-primary hover:text-on-primary'
                  }`}
                >
                  <span>Consultar por WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.title)}
                  className="w-full min-h-[44px] inline-flex items-center justify-center px-gutter-md py-2 rounded-full font-label text-label-sm text-primary hover:bg-surface-ice transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Agendar este servicio →
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
