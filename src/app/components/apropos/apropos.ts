import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { CountUp } from '../../shared/count-up';

@Component({
  selector: 'app-apropos',
  standalone: true,
  imports: [Reveal, CountUp],
  templateUrl: './apropos.html',
  styleUrl: './apropos.css'
})
export class Apropos {}
