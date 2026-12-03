import { Component, DestroyRef, ElementRef, HostListener, afterNextRender, inject, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/reveal';
import { CountUp } from '../../shared/count-up';

interface GalleryItem {
  src: string;
  alt: string;
  category: string;
}

@Component({
  selector: 'app-creations',
  imports: [RouterLink, Reveal, CountUp],
  templateUrl: './creations.html',
  styleUrl: './creations.css',
})
export class Creations {
  private readonly destroyRef = inject(DestroyRef);
  private readonly videos = viewChildren<ElementRef<HTMLVideoElement>>('vid');

  gallery: GalleryItem[] = [
    { src: '/creations/fxlipCreation.png',     alt: 'Affiche FXLIP',                                   category: 'Affiche' },
    { src: '/creations/affichefreelance.png',  alt: 'Affiche Freelance FXLIP',                         category: 'Affiche' },
    { src: '/creations/awade.mp4',             alt: 'Montage vidéo 100 ans Abdoulaye Wade',            category: 'Montage vidéo' },
    { src: '/creations/royalstay.png',         alt: 'Design Figma Royal Stay',                         category: 'Design' },
    { src: '/videos/EASYQUIZZ.mp4',            alt: 'Vidéo demo EASYQUIZZ',                            category: 'Site web' },
    { src: '/creations/styleprofilquinch.png', alt: 'Style profil QUINCH',                             category: 'Site web' },
    { src: '/creations/annoncefxlip.png',      alt: 'Affiche FXLIP',                                   category: 'Affiche' },
    { src: '/creations/scout.mp4',             alt: 'Montage vidéo pour Scout direction Ziguinchor',   category: 'Montage vidéo' },
    { src: '/creations/gestemps.png',          alt: 'Design Figma Gestion Temps',                      category: 'Design' },
    { src: '/videos/VidPassyshop.mp4',         alt: 'Vidéo demo PassyBEAUTY',                          category: 'Site web' },
    { src: '/creations/MAVERICK.mp4',          alt: 'Vidéo tiktok MAVERICK',                           category: 'Montage vidéo' },
    { src: '/creations/modifvidcapcut.png',    alt: 'Montage vidéo via Capcut',                        category: 'Montage vidéo' },
  ];

  /** Les trois offres de services (d'après les affiches) */
  selected: GalleryItem | null = null;

  constructor() {
    // Appareils tactiles (pas de survol) : une vidéo ne joue que lorsqu'elle est bien visible,
    // et s'arrête dès qu'elle sort du viewport.
    afterNextRender(() => {
      const canHover = window.matchMedia('(hover: hover)').matches;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (canHover || reduce || typeof IntersectionObserver === 'undefined') return;

      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const v = e.target as HTMLVideoElement;
            if (e.isIntersecting) v.play().catch(() => undefined);
            else v.pause();
          }
        },
        { threshold: 0.6 },
      );
      this.videos().forEach((v) => io.observe(v.nativeElement));
      this.destroyRef.onDestroy(() => io.disconnect());
    });
  }

  /** Détermine si un item de la galerie est une vidéo (.mp4) plutôt qu'une image */
  isVideo(item: GalleryItem | null): boolean {
    return !!item && item.src.toLowerCase().endsWith('.mp4');
  }

  /** Aperçu vidéo au survol / focus clavier (desktop) */
  preview(ev: Event, on: boolean): void {
    const video = (ev.currentTarget as HTMLElement).querySelector('video');
    if (!video) return;
    if (on) {
      video.play().catch(() => undefined);
    } else {
      video.pause();
      video.currentTime = 0.1;
    }
  }

  open(item: GalleryItem): void {
    this.selected = item;
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.selected = null;
  }
}
