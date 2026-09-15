import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../../../models/school-data.models';
import { AuthService } from '../../../services/com.logins/auth.service';
import { ActivatedRoute } from '@angular/router';
import { MatCard } from '@angular/material/card';
import { MatCardTitle } from '@angular/material/card';
import { MatCardContent } from '@angular/material/card';
import { MatCardActions } from '@angular/material/card';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatLabel } from '@angular/material/form-field';
import { MatError } from '@angular/material/form-field';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup-component',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCard,
    MatCardTitle,
    MatCardContent,
    MatCardActions,
    MatFormField,
    MatInput,
    MatLabel,
    MatButtonModule,
    MatInput,
    MatButtonModule,
    MatError,

  ],
  templateUrl: './signup-component.html',
  styleUrls: ['./signup-component.css']
})
export class SignupComponent implements OnInit {
  user: User = {
    firstName: '',
    lastName: '',
    registrationId: '',
    password: ''
  };
  schoolCode: string | null = null;
  schoolName: string | null = null;
  passwordConfirm = '';
  successMessage: string | null = null;
  errorMessage: string | null = null;
  showLoginLink = false;

  ngOnInit(): void {
    this.schoolCode = this.route.snapshot.paramMap.get('id');
    this.schoolName = localStorage.getItem('selectedSchool');
  }

  constructor(private authService: AuthService, private route: ActivatedRoute) { }
  signUp() {
    if (this.user.password !== this.passwordConfirm) {
      this.errorMessage = 'Passwords do not match!';
      this.successMessage = null;
      return;
    }
    this.authService.register(this.user).subscribe({
      next: (res) => {
        if (res.success) {
          this.successMessage = res.message || 'Registration successful!';
          this.errorMessage = null;
          // Instead of auto‑redirect, show a link
          this.showLoginLink = true;
        } else {
          this.errorMessage = res.message || 'Registration failed';
        }
      },
      error: (err) => {
        this.successMessage = null;
        this.errorMessage = err.error?.message || err.message || 'Unknown error';
        console.error('Registration error:', err);
      }
    });
  }
}