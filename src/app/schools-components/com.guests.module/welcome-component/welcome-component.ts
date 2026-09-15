import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AppFooter } from '../app-footer/app-footer';

const MODULES = [
  CommonModule,
];

@Component({
  selector: 'app-welcome',
  imports: [MODULES, RouterOutlet, AppFooter],
  templateUrl: './welcome-component.html',
  styleUrl: './welcome-component.css',
})
export class SchoolsWelcomeComponent {



 constructor(private router: Router) {
  }

  onInit(): void {
 
  }

  goToSchools(): void {
    // Implement navigation to schools page
    this.router.navigate(['/welcome/schools']);

  }

  goToRetailers(): void {
    // Implement navigation to retailers page
    this.router.navigate(['/welcome/retailers-list']);
  }

  goToAbout(): void {
    // Implement navigation to about page
    this.router.navigate(['/welcome/about-community-connect']);
  }
  goToServiceProviders(): void {
    // Implement navigation to service providers page
    this.router.navigate(['/welcome/service-providers']);
  } 
}
