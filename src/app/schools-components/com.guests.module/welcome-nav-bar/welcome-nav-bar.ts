import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-welcome-nav-bar',
  imports: [CommonModule],
  templateUrl: './welcome-nav-bar.html',
  styleUrl: './welcome-nav-bar.css',
})
export class WelcomeNavBar {

  currentRoute: string = '';

  constructor(private router: Router, private route: ActivatedRoute) {
    this.router.events.subscribe(() => {
      this.currentRoute = this.router.url;
    });
  }

  goToWelcome(): void {
    this.router.navigate(['/welcome']);
  }

  isWelcomeRoute(): boolean {
    return this.currentRoute.startsWith('/welcome');
  }



signUp() {
  this.router.navigate(['/sign-up'], { relativeTo: this.route });
}

login() {
  this.router.navigate(['/login'], { relativeTo: this.route });
}


}
