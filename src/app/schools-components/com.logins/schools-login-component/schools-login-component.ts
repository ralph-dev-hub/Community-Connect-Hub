import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { LoginService } from '../../services/com.logins/schools-login.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

const MODULES: any[] = [

  MatButtonModule,

  MatIconModule,

  MatFormFieldModule,

  FormsModule,

  ReactiveFormsModule,

  CommonModule,

];

@Component({
  selector: 'app-login-component',
  imports: [MODULES],
  templateUrl: './schools-login-component.html',
  styleUrl: './schools-login-component.css',
})
export class SchoolsLoginComponent implements OnInit {

  regId: string = '';
  password: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  schoolCode: string | null = null;
  schoolName: string | null = null;


  constructor(private loginService: LoginService,
    private router: Router, 
    private route: ActivatedRoute) { }

      ngOnInit(): void {
    // Grab the :id param from the URL
    this.schoolCode = this.route.snapshot.paramMap.get('id');
    this.schoolName = localStorage.getItem('selectedSchool');

  }


  loginWithCredentials() {
    if (!this.schoolCode) {
      this.errorMessage = 'Access denied: School Code not recognized.';
      return;
    }

    this.loginService.login(this.regId, this.password, this.schoolCode).subscribe({
      next: (res) => {
        if (res.success) {
          this.errorMessage = 'hide';
          
          this.successMessage = 'Login completed successfully! We are checking your school\'s information and preparing your dashboard. This may take a few seconds...';

          // Store both user and school in localStorage
          localStorage.setItem('user', JSON.stringify(res.user));
          localStorage.setItem('school', JSON.stringify(res.school));

          // Navigate after short delay
          setTimeout(() => {
            this.router.navigate([`/schools/${this.schoolCode}/dashboard/school-statistics`]).then(() => {
              window.location.reload();
            });
          }, 3000);
        } else {
          this.errorMessage = res.error;
          console.log('Login failed:', res.error);
        }
      },
      error: (err) => {
        console.error('Full error:', err);
        this.successMessage = 'hide';
        this.errorMessage =  (err.error?.error || err.message);
      }
    });
      console.log('Data received from login service:'+ this.regId, this.password, this.schoolCode);


  }

  goToSignup(schoolCode: string | null): void {
    if (schoolCode) {
        this.router.navigate([`welcome/schools/${schoolCode}/sign-up`]);
    } else {
      this.router.navigate(['/welcome/schools/partners']);
    }
  }

  goBackToSchoolsList() {
    this.router.navigate(['/welcome/schools/partners']);
  }
}
