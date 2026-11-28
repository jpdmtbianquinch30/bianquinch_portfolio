import { Directive, ElementRef, OnDestroy, OnInit, afterNextRender, inject, input, numberAttribute } from '@angular/core';

/**
 * Observateur unique partagé par tous les éléments [reveal].
 * Ajoute la classe `.is-in` quand l'élément entre dans le viewport, une seule fois.
 */
let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver | null {
  if (observer || typeof IntersectionObserver === 'undefined') return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Les éléments rognés (clip) n'exposent qu'un filet : on se contente d'une intersection
        const ready = entry.target.classList.contains('reveal--clip') ? entry.isIntersecting : entry.intersectionRatio >= 0.12;
        if (entry.isIntersecting && ready) {
          entry.target.classList.add('is-in');
          observer?.unobserve(entry.target);
        }
      }
    },
    { threshold: [0, 0.12], rootMargin: '0px 0px -6% 0px' },
  );
  return observer;
}

/**
 * Usage :
 *   <div reveal>                       → fade-up + blur → net
 *   <div reveal="left" [revealDelay]="150">
 *   <h1 reveal="lines">                → chaque `.line > span` monte depuis un masque
 *   <figure reveal="clip">             → révélation clip-path
 * Variantes : up (défaut) · fade · left · right · scale · clip · lines
 */
@Directive({
  selector: '[reveal]',
  standalone: true,
})
export class Reveal implements OnInit, OnDestroy {
  readonly reveal = input<string>('up');
  readonly revealDelay = input(0, { transform: numberAttribute });

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    afterNextRender(() => {
      const io = getObserver();
      if (io) io.observe(this.el);
      else this.el.classList.add('is-in');
    });
  }

  ngOnInit(): void {
    const variant = this.reveal() || 'up';
    this.el.classList.add('reveal', `reveal--${variant}`);
    if (this.revealDelay()) this.el.style.setProperty('--d', `${this.revealDelay()}ms`);
  }

  ngOnDestroy(): void {
    observer?.unobserve(this.el);
  }
}
