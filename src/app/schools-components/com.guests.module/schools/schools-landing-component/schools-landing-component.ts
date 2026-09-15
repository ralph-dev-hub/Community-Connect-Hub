import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-schools-landing-component',
  imports: [RouterOutlet],
  templateUrl: './schools-landing-component.html',
  styleUrl: './schools-landing-component.css',
})
export class SchoolsLandingComponent {

  constructor(private router: Router) {}

  goToConcept(): void {
    this.router.navigate(['welcome/schools/concept']);
  }

  goToList(): void {
    this.router.navigate(['welcome/schools/partners']);
  }

  goToPartner(): void {
    this.router.navigate(['welcome/schools/join']);
  }
}
