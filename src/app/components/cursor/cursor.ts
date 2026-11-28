import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, NgZone, afterNextRender, inject, viewChild } from '@angular/core';
import { DOCUMENT } from '@angular/common';

/**
 * Curseur personnalisé (desktop uniquement) :
 * un point bleu qui suit la souris + un cercle qui la suit avec un léger retard.
 * - lien / bouton → le cercle grandit
 * - [data-cursor="view"] → le cercle affiche "VIEW"
 * Désactivé sur tactile et avec prefers-reduced-motion.
 */
@Component({
  selector: 'app-cursor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cursor" aria-hidden="true">
      <div class="dot" #dot></div>
      <div class="ring" #ring><span class="ring-label">VIEW</span></div>
    </div>
  `,
  styleUrl: './cursor.css',
})
export class Cursor {
  private readonly zone = inject(NgZone);
  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly dot = viewChild.required<ElementRef<HTMLElement>>('dot');
  private readonly ring = viewChild.required<ElementRef<HTMLElement>>('ring');

  constructor() {
    afterNextRender(() => {
      const win = this.doc.defaultView;
      if (!win) return;
      const fine = win.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const reduce = win.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!fine || reduce) return;

      const html = this.doc.documentElement;
      const dot = this.dot().nativeElement;
      const ring = this.ring().nativeElement;

      let x = -100, y = -100;   // position réelle de la souris
      let rx = -100, ry = -100; // position du cercle (avec retard)
      let raf = 0;
      let shown = false;

      const loop = () => {
        rx += (x - rx) * 0.18;
        ry += (y - ry) * 0.18;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(loop) : 0;
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        x = e.clientX;
        y = e.clientY;
        dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (!shown) {
          shown = true;
          rx = x;
          ry = y;
          html.classList.add('has-cursor');
          ring.classList.add('on');
          dot.classList.add('on');
        }
        if (!raf) raf = requestAnimationFrame(loop);
      };

      const onOver = (e: Event) => {
        const t = e.target as Element | null;
        const view = t?.closest('[data-cursor="view"]');
        const action = t?.closest('a, button, [role="button"], input, textarea, select');
        ring.classList.toggle('view', !!view);
        ring.classList.toggle('action', !view && !!action);
        dot.classList.toggle('hide', !!view);
      };

      const onDown = () => ring.classList.add('down');
      const onUp = () => ring.classList.remove('down');
      const onLeave = () => {
        ring.classList.remove('on');
        dot.classList.remove('on');
      };
      const onEnter = () => {
        if (!shown) return;
        ring.classList.add('on');
        dot.classList.add('on');
      };

      // Hors zone Angular : aucun cycle de détection à chaque mouvement
      this.zone.runOutsideAngular(() => {
        win.addEventListener('pointermove', onMove, { passive: true });
        this.doc.addEventListener('mouseover', onOver, { passive: true });
        this.doc.addEventListener('mousedown', onDown, { passive: true });
        this.doc.addEventListener('mouseup', onUp, { passive: true });
        this.doc.documentElement.addEventListener('mouseleave', onLeave);
        this.doc.documentElement.addEventListener('mouseenter', onEnter);
      });

      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(raf);
        html.classList.remove('has-cursor');
        win.removeEventListener('pointermove', onMove);
        this.doc.removeEventListener('mouseover', onOver);
        this.doc.removeEventListener('mousedown', onDown);
        this.doc.removeEventListener('mouseup', onUp);
        this.doc.documentElement.removeEventListener('mouseleave', onLeave);
        this.doc.documentElement.removeEventListener('mouseenter', onEnter);
      });
    });
  }
}
