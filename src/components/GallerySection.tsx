import { useEffect, useMemo, useState } from 'react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/clinicData';
import { ResilientImage } from './ResilientImage';

const FILTER_CATEGORIES = ['Todas', 'Estética', 'Guardería', 'Caninos', 'Felinos'] as const;
type FilterCategory = (typeof FILTER_CATEGORIES)[number];

const INITIAL_VISIBLE_COUNT = 6;

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Todas');
  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Todas') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleItems = useMemo(() => {
    if (activeCategory !== 'Todas' || showAll) return filteredItems;
    return filteredItems.slice(0, INITIAL_VISIBLE_COUNT);
  }, [activeCategory, filteredItems, showAll]);

  const activeItem: GalleryItem | null =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const handleCategoryChange = (category: FilterCategory) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  return (
    <section id="galeria" className="bg-surface-ice py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl">
        <div className="max-w-2xl mx-auto text-center mb-gutter-xl flex flex-col gap-gutter-md items-center">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Nuestros Pacientes y Momentos Sanimal
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Historias reales de amor, recuperación y cuidado en nuestra clínica.
          </p>

          <div
            role="tablist"
            aria-label="Filtrar galería por categoría"
            className="flex flex-wrap items-center justify-center gap-gutter-xs pt-gutter-xs"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-gutter-md py-gutter-sm rounded-full font-label text-label-sm transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface text-on-surface-variant hover:text-primary hover:bg-primary-container/50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className="bg-surface rounded-xl p-gutter-sm shadow-organic flex flex-col gap-gutter-sm group"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Ver detalle de ${item.title}`}
                className="overflow-hidden rounded-lg aspect-square w-full text-left bg-surface-ice cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.alt}
                  fallbackLabel={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-surface-enter"
                />
              </button>
              <figcaption className="px-gutter-sm pb-gutter-xs flex items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-on-surface">{item.title}</span>
                <span className="font-label text-label-sm text-primary bg-surface-ice px-gutter-sm py-gutter-xs rounded-full shrink-0">
                  {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {activeCategory === 'Todas' && filteredItems.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-gutter-xl flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-surface text-primary font-label text-label-lg shadow-organic hover:bg-primary hover:text-on-primary transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>
                {showAll
                  ? 'Mostrar menos fotos'
                  : `Ver todas las fotos (${filteredItems.length})`}
              </span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {showAll ? 'expand_less' : 'expand_more'}
              </span>
            </button>
          </div>
        )}
      </div>

      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-on-surface/80 backdrop-blur-xs flex items-center justify-center p-gutter-md sm:p-gutter-xl"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="bg-surface rounded-xl shadow-organic-lg max-w-3xl w-full overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] max-h-[65vh] bg-surface-container flex items-center justify-center">
              <ResilientImage
                src={activeItem.imageUrl}
                alt={activeItem.alt}
                fallbackLabel={activeItem.title}
                className="w-full h-full object-contain"
                eager
              />
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Cerrar galería"
                className="absolute top-gutter-md right-gutter-md w-10 h-10 rounded-full bg-surface text-on-surface shadow-organic flex items-center justify-center hover:bg-surface-ice transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-label text-label-sm text-primary bg-surface-ice px-gutter-sm py-gutter-xs rounded-full">
                    {activeItem.category}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                </div>
                <h3 id="lightbox-title" className="font-headline text-headline-md text-on-surface">
                  {activeItem.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">{activeItem.story}</p>
              </div>

              <div className="flex items-center gap-gutter-sm shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  aria-label="Foto anterior"
                  className="w-11 h-11 rounded-full bg-surface-ice text-primary hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                  }
                  aria-label="Siguiente foto"
                  className="w-11 h-11 rounded-full bg-surface-ice text-primary hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
