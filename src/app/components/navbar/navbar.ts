import { Component, DestroyRef, ElementRef, HostListener, NgZone, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  path: string;
  label: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  private readonly zone = inject(NgZone);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  menuOpen = false;
  readonly scrolled = signal(false);

  readonly links: NavItem[] = [
    { path: '/apropos', label: 'À propos' },
    { path: '/parcours', label: 'Parcours' },
    { path: '/experiences', label: 'Expériences' },
    { path: '/projets', label: 'Projets' },
    { path: '/creations', label: 'Créations' },
    { path: '/services', label: 'Services & Offres' },
    { path: '/explorations', label: 'Explorations' },
  ];

  constructor() {
    afterNextRender(() => {
      let raf = 0;
      const update = () => {
        raf = 0;
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        // Progression de lecture : transform uniquement, aucune mise en page
        this.host.nativeElement.style.setProperty('--progress', max > 0 ? String(Math.min(y / max, 1)) : '0');
        const isScrolled = y > 24;
        if (isScrolled !== this.scrolled()) this.zone.run(() => this.scrolled.set(isScrolled));
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      this.zone.runOutsideAngular(() => window.addEventListener('scroll', onScroll, { passive: true }));
      update();
      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(raf);
        window.removeEventListener('scroll', onScroll);
      });
    });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    document.body.style.overflow = this.menuOpen ? 'hidden' : '';
  }

  closeMenu() {
    this.menuOpen = false;
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.menuOpen) this.closeMenu();
  }
}
