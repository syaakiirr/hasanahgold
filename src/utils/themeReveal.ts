type ThemeRevealOrigin = { x: number; y: number };

let previousZone = -1;

/** Choose corners, edges and centre without repeating the previous region. */
function variedThemeOrigin(width: number, height: number, random = Math.random, previous = -1) {
  const zones = [
    [0.07, 0.07],
    [0.93, 0.07],
    [0.93, 0.93],
    [0.07, 0.93],
    [0.06, 0.5],
    [0.94, 0.5],
    [0.5, 0.06],
    [0.5, 0.94],
    [0.5, 0.5],
  ];
  const draw = Math.max(0, Math.min(0.999999, random()));
  let zone = Math.floor(draw * (previous >= 0 ? 8 : 9));
  if (previous >= 0 && zone >= previous) zone++;
  const [x, y] = zones[zone];
  const jitter = () => (Math.max(0, Math.min(1, random())) - 0.5) * 0.07;
  return {
    origin: {
      x: Math.max(12, Math.min(width - 12, width * (x + jitter()))),
      y: Math.max(12, Math.min(height - 12, height * (y + jitter()))),
    },
    zone,
  };
}

/** Twelve smooth lobed segments, in viewport pixels, expanding beyond every corner. */
function themeRevealPath(progress: number, origin: ThemeRevealOrigin, width: number, height: number, phase = 0) {
  const p = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const w = Math.max(1, Number.isFinite(width) ? width : 1);
  const h = Math.max(1, Number.isFinite(height) ? height : 1);
  const x = Math.max(0, Math.min(w, Number.isFinite(origin.x) ? origin.x : w / 2));
  const y = Math.max(0, Math.min(h, Number.isFinite(origin.y) ? origin.y : h / 2));
  // Ensure the final frame (p = 1) always clears every corner even on tall/wide viewports
  const reach = (Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) / 0.72) * 1.08;
  const points = Array.from({ length: 12 }, (_, index) => {
    const angle = (index * Math.PI) / 6;
    const radius =
      reach *
      p *
      (1 + 0.12 * Math.sin(angle * 3 + p * 0.65 + phase) + 0.065 * Math.cos(angle * 5 - p * 0.35 - phase * 0.7));
    return { x: x + Math.cos(angle) * radius, y: y + Math.sin(angle) * radius };
  });
  const f = (n: number) => Number(n.toFixed(2));
  let path = `M${f(points[0].x)} ${f(points[0].y)}`;
  for (let i = 0; i < points.length; i++) {
    const before = points[(i + 11) % 12];
    const start = points[i];
    const end = points[(i + 1) % 12];
    const after = points[(i + 2) % 12];
    path += `C${f(start.x + (end.x - before.x) / 6)} ${f(start.y + (end.y - before.y) / 6)} ${f(end.x - (after.x - start.x) / 6)} ${f(end.y - (after.y - start.y) / 6)} ${f(end.x)} ${f(end.y)}`;
  }
  return path + 'Z';
}

type RevealHandle = {
  done: boolean;
  finish: () => void;
};

let activeReveal: RevealHandle | undefined;

/**
 * Runs the 000h by Cojeev organic lobed View Transition reveal around a synchronous DOM theme update.
 * Uses WAAPI on ::view-transition-new(root) so it runs smoothly on the compositor across any scroll
 * position (top, middle, or bottom sections) without being cancelled by scroll-anchoring.
 */
export function runOrganicThemeReveal(mutate: () => void, _originEl?: HTMLElement | null): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    mutate();
    return;
  }

  activeReveal?.finish();

  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => {
      ready: Promise<void>;
      finished: Promise<void>;
      skipTransition?: () => void;
    };
  };

  const prefersReduced =
    typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (
    prefersReduced ||
    doc.hidden ||
    typeof doc.startViewTransition !== 'function' ||
    typeof CSS === 'undefined' ||
    !CSS.supports('clip-path', 'path("M0 0L1 0L1 1Z")')
  ) {
    mutate();
    return;
  }

  const canvas = doc.documentElement;
  const width = canvas.clientWidth || window.innerWidth;
  const height = canvas.clientHeight || window.innerHeight;
  const choice = variedThemeOrigin(width, height, Math.random, previousZone);
  const origin = choice.origin;
  previousZone = choice.zone;
  const phase = Math.random() * Math.PI * 2;
  const duration = 1150 + Math.round(Math.random() * 180);

  const steps = 32;
  const clipFrames = Array.from({ length: steps + 1 }, (_, i) => {
    const p = i / steps;
    return `path("${themeRevealPath(p, origin, width, height, phase)}")`;
  });

  let anim: Animation | undefined;
  let view: ReturnType<NonNullable<typeof doc.startViewTransition>> | null = null;

  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const quietChanged = () => {
    if (media.matches || doc.hidden) reveal.finish();
  };

  const reveal: RevealHandle = {
    done: false,
    finish() {
      if (reveal.done) return;
      reveal.done = true;
      anim?.cancel();
      view?.skipTransition?.();
      media.removeEventListener('change', quietChanged);
      doc.removeEventListener('visibilitychange', quietChanged);
      if (activeReveal === reveal) {
        canvas.removeAttribute('data-theme-reveal');
        canvas.removeAttribute('data-theme-origin');
        activeReveal = undefined;
      }
    },
  };

  activeReveal = reveal;
  canvas.setAttribute('data-theme-reveal', 'organic');
  canvas.setAttribute('data-theme-origin', `${origin.x.toFixed(1)} ${origin.y.toFixed(1)}`);

  media.addEventListener('change', quietChanged);
  doc.addEventListener('visibilitychange', quietChanged);

  try {
    view = doc.startViewTransition(() => {
      if (!reveal.done) mutate();
    });

    void view.ready.then(
      () => {
        if (reveal.done) return;
        if (media.matches || doc.hidden) {
          reveal.finish();
          return;
        }
        anim = canvas.animate(
          { clipPath: clipFrames },
          {
            duration,
            easing: 'cubic-bezier(0.42, 0, 0.18, 1)',
            pseudoElement: '::view-transition-new(root)',
            fill: 'forwards',
          },
        );
      },
      () => reveal.finish(),
    );

    void view.finished.then(
      () => reveal.finish(),
      () => reveal.finish(),
    );
  } catch {
    reveal.finish();
  }
}
