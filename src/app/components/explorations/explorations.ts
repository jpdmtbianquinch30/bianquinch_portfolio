import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';

interface SkillRow {
  label: string;
  tags: string[];
}

interface SkillGroup {
  title: string;
  rows: SkillRow[];
}

@Component({
  selector: 'app-explorations',
  imports: [Reveal],
  templateUrl: './explorations.html',
  styleUrl: './explorations.css',
})
export class Explorations {
  groups: SkillGroup[] = [
    {
      title: 'Développement logiciel',
      rows: [
        { label: 'Langages', tags: ['Java', 'PHP', 'JavaScript', 'TypeScript', 'SQL', 'Python (vision par ordinateur)'] },
        { label: 'Java d\'entreprise', tags: ['Servlet', 'JSP', 'JSTL', 'Filtres', 'CDI', 'EJB', 'JPA', 'Hibernate'] },
        { label: 'Spring', tags: ['Spring MVC', 'Spring Boot', 'Spring Data JPA', 'Validation', 'Gestion centralisée des erreurs'] },
        { label: 'Autres back-ends', tags: ['Laravel', 'ASP.NET Core', 'Blazor'] },
        { label: 'Front-end', tags: ['Angular', 'HTML', 'CSS', 'Thymeleaf'] },
      ],
    },
    {
      title: 'Bases de données',
      rows: [
        { label: 'SGBD', tags: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'SQL Server'] },
        { label: 'Pratiques', tags: ['Migrations Flyway', 'Résolution du problème N+1'] },
      ],
    },
    {
      title: 'Architecture et qualité',
      rows: [
        { label: 'Conception', tags: ['Architecture en couches', 'DTO et Mapper', 'Monolithe modulaire (Spring Modulith)', 'Principes SOLID', 'Design Patterns', 'UML'] },
        { label: 'API', tags: ['API REST', 'OpenAPI (Swagger)', 'Web services SOAP'] },
        { label: 'Tests', tags: ['JUnit', 'Mockito', 'Testcontainers', 'QA'] },
      ],
    },
    {
      title: 'Outils et déploiement',
      rows: [
        { label: 'Outils', tags: ['Git', 'Maven', 'Docker', 'Docker Compose', 'Jira'] },
        { label: 'Notions', tags: ['Linux et administration réseau', 'AWS et cloud (cours)'] },
        { label: 'Sécurité', tags: ['Authentification par filtre', 'BCrypt', 'Notions de JWT'] },
      ],
    },
    {
      title: 'Intelligence artificielle',
      rows: [
        { label: '', tags: ['Vision par ordinateur (YOLO)', 'IA générative et LLM', 'Chatbots', 'Automatisations n8n'] },
      ],
    },
    {
      title: 'Création digitale',
      rows: [
        { label: 'Image et vidéo', tags: ['Montage vidéo', 'Design graphique', 'Affiches et logos', 'Canva', 'CapCut'] },
        { label: 'Documents', tags: ['Création de CV', 'Mise en page de rapports', 'Word', 'Excel', 'PDF'] },
      ],
    },
    {
      title: 'Business et organisation',
      rows: [
        { label: 'Offre', tags: ['Offres de services chiffrées en trois gammes (sites, bureautique, vidéo et design)', 'Paiement par Wave', 'Prospection de clients'] },
        { label: 'Leadership', tags: ['Leadership', 'Gestion de projet', 'Organisation d\'événements', 'Gestion budgétaire', 'Communication'] },
        { label: 'Équipe', tags: ['Travail en équipe (exposé de groupe sur CDI)', 'Méthodes Scrum et Kanban', 'Anglais technique'] },
      ],
    },
  ];

  /** Bandeau défilant : l'essentiel de la stack */
  readonly marquee = ['Java', 'Spring Boot', 'Laravel', 'Angular', 'PostgreSQL', 'Docker', 'TypeScript', 'Python', 'n8n', 'CapCut', 'Canva'];
}
