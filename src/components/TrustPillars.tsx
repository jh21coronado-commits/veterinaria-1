import { TRUST_PILLARS } from '../data/clinicData';

export function TrustPillars() {
  return (
    <section className="bg-surface-ice py-section-sm" aria-label="Pilares de atención">
      <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {TRUST_PILLARS.map((pillar) => {
            const iconBg =
              pillar.variant === 'accent'
                ? 'bg-accent-container text-on-accent-container'
                : 'bg-primary-container text-on-primary-container';

            return (
              <article
                key={pillar.id}
                className="bg-surface rounded-xl p-gutter-lg shadow-organic flex flex-col gap-gutter-md h-full"
              >
                <div
                  className={`w-12 h-12 rounded-full ${iconBg} flex items-center justify-center shrink-0`}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    {pillar.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-title text-title-lg text-on-surface">{pillar.title}</h2>
                  <p className="font-body text-body-sm text-on-surface-variant">{pillar.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
