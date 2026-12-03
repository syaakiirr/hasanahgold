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
        let stagger = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          entry.target.classList.remove('reveal-pending');
          if (reduced.matches || entry.target.contains(document.activeElement)) continue;

          const isText = entry.target.hasAttribute('data-text-reveal');
          const lineIndex = isText ? [...entry.target.parentElement!.children].indexOf(entry.target) : stagger++;
          const delay = isText ? lineIndex * 85 : Math.min(lineIndex * 55, 220);

          const animation = entry.target.animate(
            isText
              ? [
                  { opacity: 0, transform: 'translateY(16px)', clipPath: 'inset(0 0 100% 0)' },
                  { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
                ]
              : [
                  { opacity: 0, transform: 'translateY(18px)' },
                  { opacity: 1, transform: 'none' },
                ],
            { duration: 560, delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' },
          );
          animations.add(animation);
          animation.onfinish = animation.oncancel = () => animations.delete(animation);
        }
      },
      { threshold: 0.06 },
    );

    // Hide only below-the-fold elements *before* they enter the viewport so they never flash/rollback
    document.querySelectorAll('[data-reveal], [data-text-reveal]').forEach((element) => {
      if (element.getBoundingClientRect().top > initialFold) {
        element.classList.add('reveal-pending');
        observer.observe(element);
      }
    });

    const stop = () => {
      for (const animation of animations) animation.cancel();
      document.querySelectorAll('.reveal-pending').forEach((el) => el.classList.remove('reveal-pending'));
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
