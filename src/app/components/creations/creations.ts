import { Component, DestroyRef, ElementRef, HostListener, afterNextRender, inject, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/reveal';
import { CountUp } from '../../shared/count-up';

interface GalleryItem {
  src: string;
  alt: string;
  category: string;
}

interface Offer {
  brand: string;
  title: string;
  tagline?: string;
  poster: string;
  alt: string;
  services: string[];
  price: string;
  priceNote?: string;
}

interface Tarif {
  name: string;
  desc: string;
  price: string;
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
  offers: Offer[] = [
    {
      brand: 'Phil Digital',
      title: 'Développement web & solutions numériques',
      poster: '/creations/affiche-sites-web.jpg',
      alt: 'Affiche Phil Digital — Développement web et solutions numériques',
      services: [
        'Création de sites vitrines',
        'Sites e-commerce et catalogues',
        'Portfolios professionnels',
        'Landing pages',
        'Refonte de sites web',
        'Maintenance et assistance',
      ],
      price: '90 000 à 150 000 FCFA',
      priceNote: 'Site vitrine · autres prestations sur devis',
    },
    {
      brand: 'Phil Digital',
      title: 'Vos solutions numériques en un seul contact',
      tagline: 'Bureautique, abonnements, CV, logos et assistance informatique.',
      poster: '/creations/affiche-bureautique.jpg',
      alt: 'Affiche Phil Digital — Solutions numériques en un seul contact',
      services: [
        'Création de CV professionnel',
        'CV + lettre de motivation',
        'Installation et optimisation PC',
        'Documents Word et PDF',
        'Création de logos',
        'Assistance informatique à distance',
        'Mise en page de rapports et mémoires',
      ],
      price: '25 000 FCFA',
      priceNote: 'Pack Microsoft Office · abonnements CapCut Pro et Canva Pro sur commande',
    },
    {
      brand: 'Phil Creative Studio',
      title: 'Montage vidéo & design graphique',
      tagline: 'Donnez plus d\'impact à votre image.',
      poster: '/creations/affiche-video-design.jpg',
      alt: 'Affiche Phil Creative Studio — Montage vidéo et design graphique',
      services: [
        'Montage TikTok et Instagram Reels',
        'Montage vidéo YouTube',
        'Vidéos publicitaires',
        'Publicités pour boutiques',
        'Affiches et flyers',
        'Miniatures YouTube',
        'Création de logos et visuels',
      ],
      price: 'Dès 3 000 FCFA',
      priceNote: 'Montage vidéo · packs de 10 000 à 35 000 FCFA',
    },
  ];

  /** Grille tarifaire (d'après les affiches) */
  tarifs: Tarif[] = [
    { name: 'Montage vidéo', desc: 'TikTok · Reels · YouTube', price: 'Dès 3 000 FCFA' },
    { name: 'Pack Starter', desc: '2 vidéos + 1 affiche', price: '10 000 FCFA' },
    { name: 'Pack Business', desc: '4 vidéos + 2 affiches', price: '20 000 FCFA' },
    { name: 'Pack Pro', desc: '8 vidéos + 4 affiches', price: '35 000 FCFA' },
    { name: 'Pack Microsoft Office', desc: 'Bureautique', price: '25 000 FCFA' },
    { name: 'Site vitrine', desc: 'Autres prestations sur devis', price: '90 000 à 150 000 FCFA' },
    { name: 'CapCut Pro · Canva Pro', desc: 'Abonnements', price: 'Sur commande' },
  ];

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

  /** Ouvre une affiche d'offre dans la visionneuse */
  openPoster(o: Offer): void {
    this.selected = { src: o.poster, alt: o.alt, category: 'Affiche' };
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.selected = null;
  }
}
