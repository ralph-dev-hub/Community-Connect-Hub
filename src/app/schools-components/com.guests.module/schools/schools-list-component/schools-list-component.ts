import { Component, OnInit } from '@angular/core';
import { School } from '../../../models/school-data.models';
import { SchoolService } from '../../../services/com.schools/school.service';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCard } from '@angular/material/card';
import { Router } from '@angular/router';

@Component({
  selector: 'app-schools-list-component',
  imports: [CommonModule, MatTableModule, MatCard],
  templateUrl: './schools-list-component.html',
  styleUrl: './schools-list-component.css',
})
export class SchoolsListComponent implements OnInit {

  schools: School[] = [];
    selectedSchool: School | null = null;
  schoolname: string = '';
  displayedColumns: string[] = ['schoolId', 'name', 'location', 'type', 'registrationStatus'];
    // Two alternating images
  cardImages: string[] = [
    'assets/img/gallery/art-masterclass.png',
    'assets/img/gallery/premiere.png'
  ];

  constructor(private schoolService: SchoolService, private router: Router) {}

  ngOnInit(): void {
  this.schoolService.getSchools().subscribe((schools) => {
    this.schools = schools; // directly assign the array
  });
  }
    getCardImage(index: number): string {
    // Alternate images by index
    return this.cardImages[index % this.cardImages.length];
  }
    selectSchool(school: School): void {
    this.selectedSchool = school;
    localStorage.setItem('selectedSchool', school.name);
    this.router.navigate([`/welcome/schools/${school.schoolCode}/login`]);
  }
}
