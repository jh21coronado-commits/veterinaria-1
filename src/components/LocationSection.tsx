import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { buildWhatsAppUrl, CLINIC_CONTACT } from '../data/clinicData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ResolvedClinicPlace {
  displayName: string;
  formattedAddress: string;
  location: { lat: number; lng: number };
  googleMapsURI: string;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const CLINIC_SEARCH_QUERY =
  'Clínica Veterinaria Sanimal, Calle 8 # 5-21, Chía, Cundinamarca, Colombia';
const FALLBACK_ADDRESS_QUERY = 'Calle 8 # 5-21, Chía, Cundinamarca, Colombia';
const FALLBACK_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  CLINIC_SEARCH_QUERY
)}`;

function isQuotaError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error ?? '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceeded') ||
    msg.includes('429')
  );
}

interface ClinicMapCanvasProps {
  mapTypeId: 'roadmap' | 'hybrid';
  onPlaceResolved: (place: ResolvedClinicPlace) => void;
  recenterNonce: number;
}

function ClinicMapCanvas({
  mapTypeId,
  onPlaceResolved,
  recenterNonce,
}: ClinicMapCanvasProps) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [place, setPlace] = useState<ResolvedClinicPlace | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [retryToken, setRetryToken] = useState(0);

  const onPlaceResolvedRef = useRef(onPlaceResolved);
  onPlaceResolvedRef.current = onPlaceResolved;

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<ResolvedClinicPlace | null> } | null>(
    null
  );

  const placesReady = Boolean(placesLib);

  useEffect(() => {
    if (!placesReady || !placesLib) return;

    const requestKey = `${CLINIC_SEARCH_QUERY}#${retryToken}`;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    setIsLoading(true);
    setErrorMessage(null);

    const runLookup = async (): Promise<ResolvedClinicPlace | null> => {
      const searchOnce = async (query: string): Promise<ResolvedClinicPlace | null> => {
        const response = await placesLib.Place.searchByText({
          textQuery: query,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
          language: 'es',
          region: 'CO',
        });

        const first = response.places?.[0];
        if (!first?.location) return null;

        return {
          displayName: first.displayName || CLINIC_CONTACT.name,
          formattedAddress: first.formattedAddress || CLINIC_CONTACT.address,
          location: {
            lat: first.location.lat(),
            lng: first.location.lng(),
          },
          googleMapsURI: first.googleMapsURI || FALLBACK_DIRECTIONS_URL,
        };
      };

      const clinicMatch = await searchOnce(CLINIC_SEARCH_QUERY);
      if (clinicMatch) return clinicMatch;

      const streetMatch = await searchOnce(FALLBACK_ADDRESS_QUERY);
      if (streetMatch) {
        return {
          ...streetMatch,
          displayName: CLINIC_CONTACT.name,
        };
      }

      return null;
    };

    const sharedPromise =
      inFlightRef.current && inFlightRef.current.key === requestKey
        ? inFlightRef.current.promise
        : (() => {
            const p = runLookup();
            inFlightRef.current = { key: requestKey, promise: p };
            return p;
          })();

    sharedPromise
      .then((resolved) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        if (resolved) {
          setPlace(resolved);
          onPlaceResolvedRef.current(resolved);
          setInfoOpen(true);
        } else {
          setErrorMessage('No pudimos localizar la dirección en Google Maps en este momento.');
        }
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        if (inFlightRef.current?.key === requestKey) {
          inFlightRef.current = null;
        }
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setErrorMessage('No fue posible cargar el mapa interactivo en este momento.');
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [placesReady, placesLib, retryToken]);

  useEffect(() => {
    if (!map || !place || recenterNonce === 0) return;
    map.panTo(place.location);
    map.setZoom(16);
    setInfoOpen(true);
  }, [map, place, recenterNonce]);

  const handleManualRetry = useCallback(() => {
    lastFetchedKeyRef.current = null;
    setRetryToken((prev) => prev + 1);
  }, []);

  if (apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-gutter-md bg-surface-ice p-gutter-xl text-center">
        <div className="w-12 h-12 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center">
          <span className="material-symbols-outlined" aria-hidden="true">
            location_off
          </span>
        </div>
        <div className="flex flex-col gap-gutter-xs max-w-sm">
          <p className="font-title text-title-md text-on-surface">
            No pudimos cargar Google Maps
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Puedes abrir directamente nuestra ubicación en Chía usando Google Maps.
          </p>
        </div>
        <a
          href={FALLBACK_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-primary-soft transition-colors"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            directions
          </span>
          <span>Abrir en Google Maps</span>
        </a>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-gutter-sm bg-surface-ice p-gutter-xl text-center">
        <div className="w-10 h-10 rounded-full border-3 border-primary/20 border-t-primary animate-spin" />
        <p className="font-body text-body-sm text-on-surface-variant">
          Cargando ubicación en Chía, Cundinamarca...
        </p>
      </div>
    );
  }

  if (errorMessage || !place) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-gutter-md bg-surface-ice p-gutter-xl text-center">
        <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
          <span className="material-symbols-outlined" aria-hidden="true">
            map
          </span>
        </div>
        <p className="font-body text-body-sm text-on-surface-variant max-w-sm">
          {errorMessage || 'Mapa no disponible temporalmente.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleManualRetry}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-surface text-primary font-label text-label-sm shadow-sm hover:bg-primary-container/50 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              refresh
            </span>
            <span>Reintentar</span>
          </button>
          <a
            href={FALLBACK_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-primary-soft transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              directions
            </span>
            <span>Abrir en Google Maps</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={place.location}
      defaultZoom={16}
      mapTypeId={mapTypeId}
      gestureHandling="cooperative"
      streetViewControl
      fullscreenControl
      mapTypeControl={false}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.displayName}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#1B5E6F"
          borderColor="#FFFFFF"
          glyphColor="#F5A623"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="flex flex-col gap-1.5 p-1 font-body text-on-surface">
            <p className="font-title text-title-md text-on-surface leading-snug">
              {place.displayName}
            </p>
            <p className="text-body-sm text-on-surface-variant leading-snug">
              {place.formattedAddress}
            </p>
            <p className="text-label-sm text-primary pt-0.5">
              Lun–Sáb 8:00 AM – 6:00 PM · Urgencias 24h
            </p>
            <a
              href={place.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-label-sm font-semibold text-primary hover:underline"
            >
              <span>Cómo llegar en Google Maps</span>
              <span className="material-symbols-outlined text-sm" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function LocationSection() {
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedClinicPlace | null>(null);
  const [recenterNonce, setRecenterNonce] = useState(0);

  const directionsUrl = resolvedPlace?.googleMapsURI || FALLBACK_DIRECTIONS_URL;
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
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex-1 min-h-[48px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3 rounded-full bg-accent text-on-accent font-label text-label-lg shadow-organic hover:-translate-y-0.5 transition-all duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  directions
                </span>
                <span>Cómo llegar</span>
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

          {/* Contenedor del Mapa Interactivo de Google Maps */}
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
                    onClick={() => setMapTypeId('roadmap')}
                    className={`min-h-[38px] px-4 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap cursor-pointer ${
                      mapTypeId === 'roadmap'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    Mapa
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapTypeId('hybrid')}
                    className={`min-h-[38px] px-4 py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap cursor-pointer ${
                      mapTypeId === 'hybrid'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    Satélite
                  </button>
                </div>

                {resolvedPlace && (
                  <button
                    type="button"
                    onClick={() => setRecenterNonce((n) => n + 1)}
                    aria-label="Centrar mapa en Clínica Veterinaria Sanimal"
                    title="Centrar en la clínica"
                    className="w-11 h-11 rounded-full bg-surface text-primary hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center shadow-xs shrink-0 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      my_location
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="w-full h-[320px] sm:h-[440px] relative">
              {MAPS_API_KEY ? (
                <APIProvider
                  apiKey={MAPS_API_KEY}
                  libraries={['places', 'marker']}
                  language="es"
                  region="CO"
                >
                  <ClinicMapCanvas
                    mapTypeId={mapTypeId}
                    onPlaceResolved={setResolvedPlace}
                    recenterNonce={recenterNonce}
                  />
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-gutter-md bg-surface-ice p-gutter-xl text-center">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      location_on
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant max-w-sm">
                    Configura la clave de Google Maps para ver el mapa interactivo o abre la ubicación directamente en Google Maps.
                  </p>
                  <a
                    href={FALLBACK_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-sm hover:bg-primary-soft transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      directions
                    </span>
                    <span>Ver en Google Maps</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
