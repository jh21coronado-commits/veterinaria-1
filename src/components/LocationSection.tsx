import { useState } from 'react';
import { buildWhatsAppUrl, CLINIC_CONTACT } from '../data/clinicData';
import { WhatsAppIcon } from './WhatsAppIcon';

const CLINIC_MAP_QUERY =
  'Clínica Veterinaria Sanimal, Calle 8 # 5-21, Chía, Cundinamarca, Colombia';

const GOOGLE_MAPS_EXTERNAL_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CLINIC_MAP_QUERY
)}`;

function buildEmbedUrl(mapType: 'roadmap' | 'satellite'): string {
  const tParam = mapType === 'satellite' ? 'k' : '';
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    CLINIC_MAP_QUERY
  )}&t=${tParam}&z=16&ie=UTF8&iwloc=&output=embed&hl=es`;
}

export function LocationSection() {
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');

  const whatsappUrl = buildWhatsAppUrl(
    'Hola Clínica Veterinaria Sanimal, quisiera confirmar cómo llegar a la clínica en Chía.'
  );

  return (
    <section id="ubicacion" className="bg-surface py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl">
        <div className="max-w-2xl mx-auto text-center mb-section-sm flex flex-col gap-gutter-md items-center">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Encuéntranos en Chía, Cundinamarca
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Estamos ubicados en el Barrio El Campín, cerca del Colegio Nacional Diversificado, con fácil acceso para toda la comunidad.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Información de ubicación y horarios */}
          <div className="lg:col-span-5 bg-surface-ice rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-start gap-gutter-md">
                <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-on-surface">Dirección</h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {CLINIC_CONTACT.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <div className="w-11 h-11 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-on-surface">Horarios de Atención</h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {CLINIC_CONTACT.hoursRegular}
                  </p>
                  <p className="font-body text-body-sm text-primary font-medium">
                    {CLINIC_CONTACT.hoursUrgency}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <div className="w-11 h-11 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    call
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-on-surface">Líneas Directas</h3>
                  <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                    WhatsApp y Urgencias: {CLINIC_CONTACT.whatsappDisplay}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    Teléfono fijo: {CLINIC_CONTACT.landlineDisplay}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-gutter-sm pt-gutter-xs">
              <a
                href={GOOGLE_MAPS_EXTERNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex-1 min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-accent text-on-accent font-label text-label-lg shadow-organic hover:-translate-y-0.5 transition-all duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  directions
                </span>
                <span>Ver en Google Maps</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex-1 min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg shadow-organic hover:bg-primary-soft hover:-translate-y-0.5 transition-all duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <WhatsAppIcon />
                <span>Pedir indicaciones</span>
              </a>
            </div>
          </div>

          {/* Contenedor del Mapa de Google Maps (iframe gratuito sin API Key) */}
          <div className="lg:col-span-7 bg-surface rounded-xl shadow-organic-lg overflow-hidden flex flex-col border border-outline-soft/70">
            <div className="px-gutter-md sm:px-gutter-lg py-gutter-md bg-surface-ice border-b border-outline-soft/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-gutter-xs text-on-surface min-w-0">
                <span
                  className="material-symbols-outlined text-primary text-title-lg shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  pin_drop
                </span>
                <span className="font-title text-body-sm sm:text-title-md truncate">
                  {CLINIC_CONTACT.addressShort} · Chía
                </span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                <div
                  className="inline-flex items-center bg-surface rounded-full p-1 shadow-xs"
                  role="group"
                  aria-label="Tipo de vista del mapa"
                >
                  <button
                    type="button"
                    onClick={() => setMapType('roadmap')}
                    className={`min-h-[38px] px-4 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap cursor-pointer ${
                      mapType === 'roadmap'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    Mapa
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapType('satellite')}
                    className={`min-h-[38px] px-4 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap cursor-pointer ${
                      mapType === 'satellite'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    Satélite
                  </button>
                </div>

                <a
                  href={GOOGLE_MAPS_EXTERNAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ver en Google Maps"
                  title="Ver en Google Maps"
                  className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-surface text-primary hover:bg-primary hover:text-on-primary transition-colors inline-flex items-center gap-1.5 font-label text-label-sm shadow-xs shrink-0 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    open_in_new
                  </span>
                  <span className="hidden sm:inline">Abrir</span>
                </a>
              </div>
            </div>

            <div className="w-full h-[320px] sm:h-[440px] relative bg-surface-ice">
              <iframe
                title="Ubicación de Clínica Veterinaria Sanimal en Chía, Cundinamarca"
                src={buildEmbedUrl(mapType)}
                className="w-full h-full border-0 block"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
