import { Routes } from '@angular/router';
import { Hero } from './components/hero/hero';
import { Apropos } from './components/apropos/apropos';
import { Parcours } from './components/parcours/parcours';
import { Experiences } from './components/experiences/experiences';
import { Projets } from './components/projets/projets';
import { Creations } from './components/creations/creations';
import { Services } from './components/services/services';
import { Explorations } from './components/explorations/explorations';
import { Contact } from './components/contact/contact';

const brand = 'FXLIP · Jean Philippe Diego Bianquinch';

export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  { path: 'accueil', component: Hero, title: `${brand} — Développeur Full-Stack` },
  { path: 'apropos', component: Apropos, title: `À propos — ${brand}` },
  { path: 'parcours', component: Parcours, title: `Parcours — ${brand}` },
  { path: 'experiences', component: Experiences, title: `Expériences — ${brand}` },
  { path: 'projets', component: Projets, title: `Projets — ${brand}` },
  { path: 'creations', component: Creations, title: `Créations — ${brand}` },
  { path: 'services', component: Services, title: `Services & Offres — ${brand}` },
  { path: 'explorations', component: Explorations, title: `Explorations — ${brand}` },
  { path: 'contact', component: Contact, title: `Contact — ${brand}` },
];
