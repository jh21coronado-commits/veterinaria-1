import { buildWhatsAppUrl, CLINIC_CONTACT } from '../data/clinicData';

export function Footer() {
  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hola Clínica Veterinaria Sanimal, quisiera hacer una consulta.'
  );

  return (
    <footer className="bg-on-surface text-surface pt-section-lg pb-24 sm:pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-section-sm">
          {/* Marca */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-11 h-11 rounded-full bg-accent text-on-accent flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  pets
                </span>
              </div>
              <div>
                <p className="font-headline text-title-lg text-surface">{CLINIC_CONTACT.name}</p>
                <p className="font-body text-body-sm text-primary-container">
                  {CLINIC_CONTACT.locationFull}
                </p>
              </div>
            </div>
            <p className="font-body text-body-md text-primary-container max-w-prose">
              Cuidamos la vida y felicidad de quienes no tienen voz, con medicina veterinaria ética, profesional y cercana para todas las especies.
            </p>
          </div>

          {/* Ubicación y Horarios */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-lg text-surface">Ubicación y Horarios</h3>
            <div className="flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-accent shrink-0" aria-hidden="true">
                location_on
              </span>
              <p className="font-body text-body-md text-primary-container">
                {CLINIC_CONTACT.address}
              </p>
            </div>
            <div className="flex items-start gap-gutter-sm">
              <span className="material-symbols-outlined text-accent shrink-0" aria-hidden="true">
                schedule
              </span>
              <div className="font-body text-body-md text-primary-container flex flex-col gap-gutter-xs">
                <p>{CLINIC_CONTACT.hoursRegular}</p>
                <p>{CLINIC_CONTACT.hoursUrgency}</p>
              </div>
            </div>
          </div>

          {/* Contacto directo y Redes */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-lg text-surface">Contacto Directo</h3>
            <ul className="flex flex-col gap-gutter-sm">
              <li>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-sm font-body text-body-md text-primary-container hover:text-accent transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-accent" aria-hidden="true">
                    chat
                  </span>
                  <span className="tabular-nums">WhatsApp: {CLINIC_CONTACT.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_CONTACT.landlineHref}
                  className="inline-flex items-center gap-gutter-sm font-body text-body-md text-primary-container hover:text-accent transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-accent" aria-hidden="true">
                    call
                  </span>
                  <span className="tabular-nums">
                    Teléfono fijo: {CLINIC_CONTACT.landlineDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC_CONTACT.email}`}
                  className="inline-flex items-center gap-gutter-sm font-body text-body-md text-primary-container hover:text-accent transition-colors duration-state-change break-all"
                >
                  <span
                    className="material-symbols-outlined text-accent shrink-0"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <span>{CLINIC_CONTACT.email}</span>
                </a>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 pt-gutter-xs">
              <a
                href={CLINIC_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-primary-soft transition-colors duration-state-change"
              >
                <span>Facebook: Clinica Sanimal</span>
              </a>
              <a
                href={CLINIC_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-primary-soft transition-colors duration-state-change"
              >
                <span>Instagram: Clinica Veterinaria Sanimal</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-primary-container">
          <p className="font-body text-body-sm">
            © 2026 {CLINIC_CONTACT.name}. Todos los derechos reservados.
          </p>
          <p className="font-body text-body-sm">{CLINIC_CONTACT.locationFull}</p>
        </div>
      </div>
    </footer>
  );
}
