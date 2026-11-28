import { Component, DestroyRef, ElementRef, NgZone, afterNextRender, inject, viewChild } from '@angular/core';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-parcours',
  standalone: true,
  imports: [Reveal],
  templateUrl: './parcours.html',
  styleUrl: './parcours.css'
})
export class Parcours {
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly timeline = viewChild.required<ElementRef<HTMLElement>>('timeline');

  constructor() {
    afterNextRender(() => {
      const el = this.timeline().nativeElement;
      let raf = 0;

      // La ligne bleue se remplit à mesure que l'on descend dans la timeline
      const update = () => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const anchor = window.innerHeight * 0.6;
        const p = (anchor - r.top) / r.height;
        el.style.setProperty('--p', Math.min(Math.max(p, 0), 1).toFixed(4));
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };

      this.zone.runOutsideAngular(() => {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
      });
      update();
      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(raf);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    });
  }
}
