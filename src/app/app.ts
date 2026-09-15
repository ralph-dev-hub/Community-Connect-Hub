import { Component, signal } from '@angular/core';
import { NavBarComponent } from './nav-bar-component/nav-bar-component';
import { FooterComponent } from './footer-component/footer-component';
import { RouterModule, RouterOutlet } from '@angular/router';




@Component({
  selector: 'app-root',
  imports: [
    NavBarComponent,
    FooterComponent,
    RouterOutlet,
    RouterModule
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('isilo-website');
}
