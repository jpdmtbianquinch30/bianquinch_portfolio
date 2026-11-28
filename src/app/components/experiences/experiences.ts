import { Component, signal } from '@angular/core';
import { Reveal } from '../../shared/reveal';

type ExpTab = 'terrain' | 'engagement';

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [Reveal],
  templateUrl: './experiences.html',
  styleUrl: './experiences.css'
})
export class Experiences {
  activeTab = signal<ExpTab>('terrain');

  setTab(tab: ExpTab) {
    this.activeTab.set(tab);
  }
}
