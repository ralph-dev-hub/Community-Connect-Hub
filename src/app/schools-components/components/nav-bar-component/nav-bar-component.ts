import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';



@Component({
  selector: 'app-nav-bar-component',
  imports: [
    MatToolbarModule,
    MatIconModule,
    CommonModule,
    MatIconModule

  ],
  templateUrl: './nav-bar-component.html',
  styleUrl: './nav-bar-component.css',
})
export class NavBarComponent {




  isLoggedIn = false;
  user: any = null;

  constructor(private router: Router) {
    // Subscribe to profile changes
    // console.log('Global sub:', this.sub());

  }
  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
      this.isLoggedIn = true;

    }
    else {
      this.login();
    }
  }

  logout(): void {
    localStorage.removeItem('user');
    this.user = null;
    this.isLoggedIn = false;
    this.router.navigate(['/welcome']);
  }

  signUp() {
    this.router.navigate(['/sign-up']);
  }

  login() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

}
