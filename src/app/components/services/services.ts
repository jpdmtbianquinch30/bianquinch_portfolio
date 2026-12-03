import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/reveal';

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

interface Poster {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-services',
  imports: [RouterLink, Reveal],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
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

  selected: Poster | null = null;

  /** Ouvre une affiche d'offre dans la visionneuse */
  openPoster(o: Offer): void {
    this.selected = { src: o.poster, alt: o.alt };
  }

  @HostListener('document:keydown.escape')
  close(): void {
    this.selected = null;
  }
}
