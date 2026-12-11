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
    <header className="sticky top-0 z-40 px-gutter-md sm:px-gutter-lg pt-gutter-md">
      <div className="max-w-7xl mx-auto bg-surface rounded-full shadow-organic px-gutter-lg py-gutter-sm flex items-center justify-between gap-gutter-md">
        <a
          href="#inicio"
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
        >
          <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              pets
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-on-surface leading-tight whitespace-nowrap">
              Clínica Veterinaria Sanimal
            </span>
            <span className="font-body text-label-sm text-on-surface-variant whitespace-nowrap">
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

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenEmergencyModal}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md sm:px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary font-label text-label-lg shadow-sm hover:bg-primary-soft hover:-translate-y-0.5 transition-all duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span
              className="material-symbols-outlined text-title-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              emergency
            </span>
            <span>Urgencias 24h</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-ice text-primary hover:bg-primary-container transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
          className="lg:hidden max-w-7xl mx-auto mt-gutter-sm bg-surface rounded-xl shadow-organic p-gutter-lg"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col gap-gutter-md">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-label-lg text-on-surface hover:text-primary py-gutter-xs"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
