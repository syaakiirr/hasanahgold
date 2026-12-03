import { useEffect } from 'react';

export function usePageMotion(key?: string) {
  useEffect(() => {
    if (!Element.prototype.animate || !window.IntersectionObserver) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;

    const animations = new Set<Animation>();
    const initialFold = window.innerHeight * 0.95;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          if (reduced.matches || entry.target.contains(document.activeElement)) continue;

          // Subtle upward settle without dropping opacity to 0 (prevents flash/rollback on scroll)
          const isText = entry.target.hasAttribute('data-text-reveal');
          const animation = entry.target.animate(
            isText
              ? [{ transform: 'translateY(10px)' }, { transform: 'none' }]
              : [{ transform: 'translateY(14px)' }, { transform: 'none' }],
            { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
          );
          animations.add(animation);
          animation.onfinish = animation.oncancel = () => animations.delete(animation);
        }
      },
      { threshold: 0.08 },
    );

    // Content stays visible if JavaScript, observers, or animations are unavailable.
    document.querySelectorAll('[data-reveal], [data-text-reveal]').forEach((element) => {
      if (element.getBoundingClientRect().top > initialFold) {
        observer.observe(element);
      }
    });

    const stop = () => {
      for (const animation of animations) animation.cancel();
    };
    const preference = () => {
      if (reduced.matches) stop();
    };
    const focus = (event: FocusEvent) => {
      for (const animation of animations) {
        if ((animation.effect as KeyframeEffect).target?.contains(event.target as Node)) animation.cancel();
      }
    };
    reduced.addEventListener('change', preference);
    document.addEventListener('focusin', focus);
    return () => {
      stop();
      observer.disconnect();
      reduced.removeEventListener('change', preference);
      document.removeEventListener('focusin', focus);
    };
  }, [key]);
}
