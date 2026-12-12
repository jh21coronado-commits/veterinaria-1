import { buildWhatsAppUrl, HERO_IMAGE } from '../data/clinicData';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hola Clínica Veterinaria Sanimal, necesito información para mi mascota.'
  );

  return (
    <section
      id="inicio"
      className="bg-surface pt-gutter-xl pb-section-sm lg:pt-section-sm lg:pb-section-lg overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
          {/* Columna Izquierda */}
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span
              role="status"
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-surface-ice text-primary font-label text-label-sm"
            >
              <span className="w-2 h-2 rounded-full bg-whatsapp shrink-0" aria-hidden="true" />
              <span>Atención en Chía, Cundinamarca • Urgencias 24/7</span>
            </span>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Cuidamos la vida y felicidad de quienes no tienen voz, pero sí todo tu amor
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Medicina veterinaria ética y profesional para mascotas convencionales, exóticas y animales de granja en Chía.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs w-full sm:w-auto">
              <a
                href="#agendar"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg sm:px-gutter-xl py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg shadow-organic hover:-translate-y-0.5 hover:shadow-organic-lg transition-all duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                  calendar_month
                </span>
                <span>Agendar Cita Ahora</span>
              </a>

              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg sm:px-gutter-xl py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-organic hover:bg-primary-soft hover:-translate-y-0.5 transition-all duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <WhatsAppIcon />
                <span>Hablar por WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Columna Derecha: Foto en forma orgánica + Tarjeta flotante */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-lg">
              <div
                className="absolute -inset-4 bg-surface-ice organic-hero-shape -z-10"
                aria-hidden="true"
              />

              <div className="overflow-hidden organic-hero-shape shadow-organic-lg bg-surface-ice aspect-[4/3]">
                <ResilientImage
                  src={HERO_IMAGE.url}
                  alt={HERO_IMAGE.alt}
                  className="w-full h-full object-cover object-top"
                  fallbackLabel="Clínica Veterinaria Sanimal"
                  eager
                />
              </div>

              <div className="mt-gutter-md sm:mt-0 sm:absolute sm:-bottom-4 sm:left-4 sm:right-4 lg:left-6 lg:right-auto bg-surface rounded-xl shadow-organic px-gutter-lg py-gutter-md flex items-center gap-gutter-md">
                <span className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-accent text-on-accent font-label text-label-lg tabular-nums shrink-0">
                  4.9 ★
                </span>
                <div>
                  <p className="font-title text-title-md text-on-surface">Excelencia en Chía</p>
                  <p className="font-body text-body-sm text-on-surface-variant">+10 años cuidando vidas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
