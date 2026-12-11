import { useEffect, useState } from 'react';

interface NavbarProps {
  onOpenEmergencyModal: () => void;
}

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#nuestra-clinica', label: 'Nuestra Clínica' },
  { href: '#galeria', label: 'Galería' },
  { href: '#agendar', label: 'Agendar Cita' },
  { href: '#ubicacion', label: 'Ubicación' },
];

export function Navbar({ onOpenEmergencyModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-gutter-lg pt-3 sm:pt-gutter-md">
      <div className="max-w-7xl mx-auto bg-surface rounded-full shadow-organic px-3 sm:px-gutter-lg py-2 sm:py-gutter-sm flex items-center justify-between gap-2 sm:gap-gutter-md">
        <a
          href="#inicio"
          className="flex items-center gap-2 sm:gap-gutter-sm min-w-0 flex-1 lg:flex-initial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-title-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              pets
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-body-sm sm:text-title-md text-on-surface leading-tight truncate font-bold">
              <span className="sm:hidden">Clínica Sanimal</span>
              <span className="hidden sm:inline">Clínica Veterinaria Sanimal</span>
            </span>
            <span className="font-body text-label-sm text-on-surface-variant truncate">
              Chía, Cundinamarca
            </span>
          </div>
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenEmergencyModal}
            className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-gutter-lg min-h-[44px] py-2 rounded-full bg-primary text-on-primary font-label text-label-sm sm:text-label-lg shadow-sm hover:bg-primary-soft hover:-translate-y-0.5 transition-all duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span
              className="material-symbols-outlined text-title-md shrink-0"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              emergency
            </span>
            <span className="sm:hidden">Urgencias</span>
            <span className="hidden sm:inline">Urgencias 24h</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-ice text-primary hover:bg-primary-container transition-colors duration-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden max-w-7xl mx-auto mt-2 bg-surface rounded-xl shadow-organic-lg p-gutter-md border border-outline-soft/60"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-[44px] px-gutter-md rounded-lg font-label text-label-lg text-on-surface hover:bg-surface-ice hover:text-primary transition-colors"
              >
                <span>{item.label}</span>
                <span className="material-symbols-outlined text-title-md text-on-surface-variant" aria-hidden="true">
                  chevron_right
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-3 pt-3 border-t border-outline-soft/70 flex flex-col gap-2">
            <a
              href="#agendar"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-accent text-on-accent font-label text-label-lg shadow-sm"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                calendar_month
              </span>
              <span>Agendar Cita Ahora</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEmergencyModal();
              }}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                emergency
              </span>
              <span>Urgencias 24 Horas</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
