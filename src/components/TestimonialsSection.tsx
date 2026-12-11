import { TESTIMONIALS } from '../data/clinicData';

export function TestimonialsSection() {
  return (
    <section className="bg-surface-ice py-section-lg" aria-label="Testimonios">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl">
        <div className="max-w-2xl mx-auto text-center mb-section-sm flex flex-col gap-gutter-md items-center">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Lo que dicen las familias de Chía
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            La confianza de quienes nos confían a sus mejores amigos cada día.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-surface rounded-xl p-gutter-xl shadow-organic flex flex-col justify-between gap-gutter-lg h-full"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-xs text-accent" aria-label="5 de 5 estrellas">
                  {[0, 1, 2, 3, 4].map((starIndex) => (
                    <span
                      key={starIndex}
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body text-body-md text-on-surface-variant">{item.quote}</p>
              </div>

              <footer className="flex items-center gap-gutter-sm">
                <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-title text-title-md shrink-0">
                  {item.initial}
                </div>
                <div>
                  <p className="font-title text-title-md text-on-surface">{item.author}</p>
                  <p className="font-body text-body-sm text-on-surface-variant">{item.neighborhood}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
