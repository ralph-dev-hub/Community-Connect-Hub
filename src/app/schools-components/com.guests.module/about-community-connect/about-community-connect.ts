import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about-community-connect',
  imports: [CommonModule],
  templateUrl: './about-community-connect.html',
  styleUrl: './about-community-connect.css',
})
export class AboutCommunityConnect {

  constructor(private router: Router) {}

  goToSchoolsList() {
    // Implement navigation to the schools list page
    this.router.navigate(['welcome/schools-list']);
  }
}
