interface WaveDividerProps {
  variant: 'surface-to-ice' | 'ice-to-surface-a' | 'surface-to-ice-b' | 'ice-to-surface-b';
}

const WAVE_PATHS: Record<WaveDividerProps['variant'], { bg: string; fg: string; path: string }> = {
  'surface-to-ice': {
    bg: 'bg-surface',
    fg: 'text-surface-ice',
    path: 'M0,32 C320,84 680,0 1080,48 C1260,68 1380,44 1440,32 L1440,80 L0,80 Z',
  },
  'ice-to-surface-a': {
    bg: 'bg-surface-ice',
    fg: 'text-surface',
    path: 'M0,48 C360,0 720,84 1080,28 C1260,0 1380,36 1440,48 L1440,80 L0,80 Z',
  },
  'surface-to-ice-b': {
    bg: 'bg-surface',
    fg: 'text-surface-ice',
    path: 'M0,20 C400,76 880,0 1440,56 L1440,80 L0,80 Z',
  },
  'ice-to-surface-b': {
    bg: 'bg-surface-ice',
    fg: 'text-surface',
    path: 'M0,44 C360,88 920,4 1440,40 L1440,80 L0,80 Z',
  },
};

export function WaveDivider({ variant }: WaveDividerProps) {
  const { bg, fg, path } = WAVE_PATHS[variant];

  return (
    <div className={`${bg} ${fg} leading-none`} aria-hidden="true">
      <svg className="w-full h-10 sm:h-16 block" viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path fill="currentColor" d={path} />
      </svg>
    </div>
  );
}
