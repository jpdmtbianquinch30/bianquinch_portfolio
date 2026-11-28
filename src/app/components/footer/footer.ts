import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, Reveal],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {}
