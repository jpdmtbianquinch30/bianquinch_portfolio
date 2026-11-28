import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input, numberAttribute } from '@angular/core';

/**
 * Compteur animé qui démarre quand l'élément devient visible.
 *   <span [countUp]="14000" countSuffix="+">14 000+</span>
 * Le contenu du template reste la valeur finale (repli si l'animation n'a pas lieu).
 */
@Directive({
  selector: '[countUp]',
  standalone: true,
})
export class CountUp implements OnDestroy {
  readonly countUp = input.required({ transform: numberAttribute });
  readonly countSuffix = input('');

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private io: IntersectionObserver | null = null;
  private raf = 0;

  constructor() {
    afterNextRender(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || typeof IntersectionObserver === 'undefined') return;

      this.io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          this.io?.disconnect();
          this.run();
        },
        { threshold: 0.6 },
      );
      this.io.observe(this.el);
    });
  }

  private run(): void {
    const target = this.countUp();
    const suffix = this.countSuffix();
    const fmt = new Intl.NumberFormat('fr-FR');
    const duration = 1800;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t); // easeOutExpo
      this.el.textContent = fmt.format(Math.round(target * eased)) + suffix;
      if (t < 1) this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
    cancelAnimationFrame(this.raf);
  }
}
