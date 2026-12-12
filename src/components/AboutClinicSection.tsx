import { ABOUT_IMAGE, CLINIC_VALUES } from '../data/clinicData';
import { ResilientImage } from './ResilientImage';

export function AboutClinicSection() {
  return (
    <section id="nuestra-clinica" className="bg-surface py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
          {/* Fotografía asimétrica izquierda */}
          <div className="lg:col-span-6 relative">
            <div className="overflow-hidden organic-arch-shape shadow-organic-lg bg-surface-ice aspect-[4/3]">
              <ResilientImage
                src={ABOUT_IMAGE.url}
                alt={ABOUT_IMAGE.alt}
                className="w-full h-full object-cover object-[50%_20%]"
                fallbackLabel="Equipo Médico Sanimal"
              />
            </div>
          </div>

          {/* Texto humano derecha */}
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-ice text-primary font-label text-label-sm">
              Nuestra Clínica en Chía
            </span>

            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Medicina veterinaria con criterio científico, calidez humana y vocación real
            </h2>

            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              En el corazón de Chía (Calle 8 # 5-21, Barrio El Campín), en Clínica Veterinaria Sanimal creemos que cada paciente merece un trato digno, tranquilo y libre de estrés. Trabajamos bajo estrictos lineamientos éticos y científicos con tarifas accesibles para toda la comunidad.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md w-full">
              {CLINIC_VALUES.map((value) => (
                <li
                  key={value}
                  className="flex items-start gap-gutter-sm bg-surface-ice rounded-lg p-gutter-md"
                >
                  <span
                    className="material-symbols-outlined text-primary shrink-0"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-body text-body-md text-on-surface">{value}</span>
                </li>
              ))}
            </ul>

            <a
              href="#ubicacion"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-organic hover:bg-primary-soft hover:-translate-y-0.5 transition-all duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                location_on
              </span>
              <span>Conocer Ubicación</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
