import { Component, DestroyRef, ElementRef, NgZone, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/reveal';
import { CountUp } from '../../shared/count-up';
import { frameRatio } from '../../shared/frame-ratio';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Reveal, CountUp],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  readonly frameRatio = frameRatio;

  /** Technologies du bandeau (reprises de la section Compétences) */
  readonly stack = ['Java', 'Spring Boot', 'Laravel', 'Angular', 'PostgreSQL', 'Docker', 'Python', 'n8n', 'CapCut', 'Canva'];

  /** Projets mis en avant (extraits de la page Projets) */
  readonly featured = [
    { title: 'QUINCH', image: '/images/projects/quinch.png', wide: true, desc: 'Application mobile e-commerce pour le marché sénégalais.', tags: ['Laravel', 'Angular', 'PostgreSQL', 'Docker'] },
    { title: 'QuizProjet', image: '/images/projects/quizprojet.png', wide: false, desc: 'Plateforme de quiz interactive avec génération de questions par IA.', tags: ['Spring Boot', 'Angular 20', 'PostgreSQL'] },
    { title: 'FXLIP', image: '/images/projects/fxlip.png', wide: false, desc: 'Marque de création digitale — site web professionnel déployé.', tags: ['HTML', 'CSS', 'JavaScript'] },
  ];

  readonly services = [
    { title: 'Développement Web', items: 'Sites vitrines · E-commerce · Portfolios · Landing pages · Refonte · Maintenance' },
    { title: 'Montage Vidéo', items: 'TikTok · Reels · YouTube · Vidéos publicitaires · Publicités pour boutiques' },
    { title: 'Design Graphique', items: 'Logos · Affiches · Flyers · Miniatures YouTube · Visuels' },
    { title: 'Bureautique & CV', items: 'CV et lettres · Word / PDF · Installation PC · Rapports et mémoires' },
  ];

  private readonly zone = inject(NgZone);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const pointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

      // Cibles (tx, ty : souris −1…1 ; sy : scroll 0…1) et valeurs lissées
      let tx = 0, ty = 0, sy = 0;
      let mx = 0, my = 0;
      let raf = 0;

      const tick = () => {
        mx += (tx - mx) * 0.07;
        my += (ty - my) * 0.07;
        const s = this.host.style;
        s.setProperty('--mx', mx.toFixed(4));
        s.setProperty('--my', my.toFixed(4));
        s.setProperty('--sy', sy.toFixed(4));
        raf = Math.abs(tx - mx) + Math.abs(ty - my) > 0.002 ? requestAnimationFrame(tick) : 0;
      };
      const kick = () => {
        if (!raf) raf = requestAnimationFrame(tick);
      };

      const onMove = (e: PointerEvent) => {
        tx = (e.clientX / window.innerWidth) * 2 - 1;
        ty = (e.clientY / window.innerHeight) * 2 - 1;
        kick();
      };
      const onScroll = () => {
        sy = Math.min(window.scrollY / window.innerHeight, 1);
        kick();
      };

      this.zone.runOutsideAngular(() => {
        if (pointerFine) window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
      });
      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('scroll', onScroll);
      });
    });
  }
}
