import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';

interface SkillGroup {
  title: string;
  tags: string[];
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
      title: 'Développement',
      tags: ['Java', 'JavaScript', 'Node.js', 'PHP', 'Python', 'C / C++', 'HTML', 'CSS', 'React', 'Angular', 'Spring Boot', 'Laravel', 'Blazor', 'Flutter', 'JEE', 'RMI', 'EJB'],
    },
    { title: 'Bases de données', tags: ['MySQL', 'PostgreSQL', 'Oracle', 'SQL Server'] },
    { title: 'Conception', tags: ['UML', 'Merise', 'Méthodes Agiles', 'Design Patterns', 'Principes SOLID', 'Calcul de Cashflow', 'Modélisation financière'] },
    { title: 'Design & Créatif', tags: ['Figma', 'CapCut', 'After Effects', 'Canva', 'Montage vidéo', 'Motion design', 'Identité visuelle'] },
    { title: 'Outils', tags: ['Git', 'GitHub', 'IntelliJ', 'VS Code', 'Docker', 'Tomcat', 'Maven'] },
  ];

  /** Bandeau défilant : les technologies de développement */
  get marquee(): string[] {
    return this.groups[0].tags;
  }
}
