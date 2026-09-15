import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';



@Component({
  selector: 'app-footer-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './footer-component.html',
  styleUrl: './footer-component.css',
})
export class FooterComponent {

  constructor(private router: Router) {
  }
  hardware() {
    this.router.navigate(['home/hardware']);
  }

  software() {
    this.router.navigate(['home/software']);
  }

  consultancy() {
    this.router.navigate(['home/consultancy']);
  }
}
