import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { frameRatio } from '../../shared/frame-ratio';

interface ProjectLink {
  label: string;
  url: string;
}

interface Project {
  title: string;
  image: string;
  badge: string;
  badgeType: 'dev' | 'done' | 'live' | 'exploration';
  desc: string;
  tags: string[];
  features?: string[];
  links?: ProjectLink[];
  /** Visuel paysage (le reste des visuels est en format affiche portrait) */
  wide?: boolean;
}

@Component({
  selector: 'app-projets',
  imports: [Reveal],
  templateUrl: './projets.html',
  styleUrl: './projets.css',
})
export class Projets {
  readonly frameRatio = frameRatio;


  /** Premier lien exploitable du projet (les liens indisponibles '#' sont ignorés) */
  mainUrl(p: Project): string | null {
    return p.links?.find((l) => l.url && l.url !== '#')?.url ?? null;
  }

  projects: Project[] = [
    {
      title: 'QUINCH',
      image: '/images/projects/quinch.png',
      wide: true,
      badge: 'En développement',
      badgeType: 'dev',
      desc: 'Application mobile e-commerce pour le marché sénégalais.',
      tags: ['Laravel', 'Angular', 'PostgreSQL', 'Docker'],
      features: [
        'Plateforme de social commerce : mise en relation d\'acheteurs, vendeurs et prestataires de services',
        'Paiement Wave / Orange Money',
        'Messagerie in-app · Notifications push',
        'Publication et découverte de contenus · communication entre utilisateurs',
        'Conception du backend et des API · intégration de l\'interface web',
        'Dashboard admin',
      ],
      links: [{ label: 'GitHub (test disponible)', url: 'https://github.com/jpdmtbianquinch30/QUINCH' }],
    },
    {
      title: 'QuizProjet',
      image: '/images/projects/quizprojet.png',
      badge: 'Terminé · Projet de groupe (4 personnes) · Méthode SCRUM',
      badgeType: 'done',
      desc: 'Plateforme de quiz interactive avec génération de questions par IA.',
      tags: ['Spring Boot', 'Java 17', 'Angular 20', 'PostgreSQL', 'Docker'],
      features: [
        '3 rôles : Admin · Évaluateur · Apprenant',
        'Génération de questions par IA (Groq / Llama 3.3)',
        'Compte à rebours · Feedback visuel en temps réel',
        'Classement des scores · Groupes d\'apprenants',
        'Sécurité JWT',
        'Rôle : Scrum Master · assurance qualité et tests des fonctionnalités',
      ],
      links: [
        { label: 'GitHub', url: 'https://github.com/jpdmtbianquinch30/QuizProjet' },
        { label: 'Vidéo démo', url: '/videos/EASYQUIZZ.mp4' },
      ],
    },
    {
      title: 'PARLE-MOI',
      image: '/images/projects/parlemoi.png',
      badge: 'Terminé · Projet client',
      badgeType: 'done',
      desc: 'Site web développé pour une cliente — plateforme d\'écoute et de réservation.',
      tags: ['Spring Boot', 'Angular', 'PostgreSQL', 'Docker'],
      links: [
        { label: 'GitHub', url: 'https://github.com/jpdmtbianquinch30/PARLEMOI' },
        { label: 'Site live (indisponible)', url: '#' },
      ],
    },
    {
      title: 'Hotel',
      image: '/images/projects/galsenhotel.png',
      badge: 'Terminé',
      badgeType: 'done',
      desc: 'Plateforme web de réservation de chambres d\'hôtel.',
      tags: ['Laravel', 'Angular', 'PostgreSQL', 'Docker'],
      features: [
        'Gestion des disponibilités · Réservation en ligne',
        'API REST · interfaces pour les clients et les administrateurs',
        'Gestion des utilisateurs, des photos, des chambres et suivi des réservations',
        'Interface admin complète',
      ],
      links: [{ label: 'GitHub', url: 'https://github.com/jpdmtbianquinch30/Hotel' }],
    },
    {
      title: 'FXLIP',
      image: '/images/projects/fxlip.png',
      badge: 'Live',
      badgeType: 'live',
      desc: 'Marque de création digitale — site web professionnel déployé.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      features: [
        'Développement web · Montage vidéo · Design graphique',
        '18 000+ abonnés TikTok · 182 700+ likes',
      ],
      links: [
        { label: 'GitHub', url: 'https://github.com/jpdmtbianquinch30/fxlip' },
        { label: 'TikTok', url: 'https://www.tiktok.com/@fxlip_3003' },
        { label: 'Visiter le site', url: 'https://jpdmtbianquinch30.github.io/fxlip/' },
      ],
    },
    {
  title: 'PASSY Boutique',
  image: '/images/projects/passy.png',
  badge: 'Live',
  badgeType: 'live',
  desc: 'Boutique e-commerce dédiée à la mode, aux vêtements traditionnels et aux soins capillaires.',
  tags: ['E-commerce', 'Responsive', 'WhatsApp'],
  features: [
    'Catalogue organisé par catégories',
    'Panier et récapitulatif de commande',
    'Commandes transmises via WhatsApp',
    'Choix du mode de paiement : Wave, Orange Money ou livraison',
  ],
  links: [
    {
      label: 'Visiter la boutique',
      url: 'https://passy-boutique.vercel.app/',
    },
  ],
},
{
  title: 'École de musique St Ephrem',
  image: '/images/projects/stephrem.png',
  badge: 'Site web',
  badgeType: 'live',
  desc: 'Site web institutionnel pour une école de musique chrétienne proposant des cours de piano, guitare et batterie.',
  tags: ['Site vitrine', 'Éducation', 'Responsive'],
  features: [
    'Présentation de l’école et de ses activités',
    'Découverte des instruments enseignés',
    'Informations sur les tarifs et inscriptions',
    'FAQ et espace de contact',
    'Intégration de WhatsApp',
  ],
  links: [
    {
      label: 'Visiter le site',
      url: 'https://st-ephrem.vercel.app/',
    },
  ],
},
{
  title: 'NOEFORMS',
  image: '/images/projects/noeforms.png',
  badge: 'Live',
  badgeType: 'live',
  desc: 'Carnet numérique de formules mathématiques permettant aux élèves et étudiants de créer, organiser et retrouver leurs formules.',
  tags: ['HTML', 'CSS', 'JavaScript', 'KaTeX', 'LaTeX'],
  features: [
    'Création, modification et suppression de formules',
    'Écriture LaTeX avec aperçu en temps réel',
    'Organisation par catégories et favoris',
    'Recherche rapide de formules',
    'Sauvegarde locale automatique (localStorage)',
    'Importation et exportation au format JSON',
    'Utilisation hors ligne sans installation',
  ],
  links: [
    {
      label: 'Visiter NOEFORMS',
      url: 'https://noeforms.vercel.app/',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/jpdmtbianquinch30/noeforms',
    },
  ],
},
    {
      title: 'Application Cashflow',
      image: '/images/projects/cashflow.png',
      badge: 'Terminé',
      badgeType: 'done',
      desc: 'Outil de calcul et analyse de flux de trésorerie.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      features: [
        'Prévisions financières · Bilans',
        'Tableaux de flux · Visualisation des données',
      ],
      links: [
        { label: 'GitHub', url: 'https://github.com/jpdmtbianquinch30/CashFlowCalcul' },
        { label: 'Test', url: 'test/Simulateur_CashFlow_AVICOLA.html' },
      ],

    },
    {
      title: 'PassyBeauty',
      image: '/images/projects/passybeauty.png',
      badge: 'Terminé',
      badgeType: 'done',
      desc: 'Site e-commerce local — catalogue produits et gestion des commandes.',
      tags: ['PHP', 'MySQL'],
      links: [
        { label: 'GitHub', url: 'https://github.com/jpdmtbianquinch30/passyBeauty' },
        { label: 'Site non disponible pour le moment', url: '#' },
        { label: 'Video Demo', url: 'videos/VidPassyshop.mp4' },
      ],
    },
    {
      title: 'ChromaDB — Recherche Sémantique ISI',
      image: '/images/projects/chromadb.png',
      badge: 'Terminé · Projet académique M1',
      badgeType: 'done',
      desc: 'Pipeline de recherche sémantique en 4 services indépendants sur le corpus ISI Keur Massar.',
      tags: ['Python', 'ChromaDB', 'TF-IDF', 'LSA', 'scikit-learn'],
      features: [
        'Extraction PDF · Chunking par fenêtre glissante',
        'Embedding local TF-IDF + LSA',
        'Indexation ChromaDB persistante',
        'Recherche sémantique avec scores cosinus',
      ],
      links: [{ label: 'GitHub', url: 'https://github.com/jpdmtbianquinch30/isi_chromadb_project' }],
    },
  ];
}
