import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Cursor } from './components/cursor/cursor';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, Cursor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'thiara-portfolio';
}
