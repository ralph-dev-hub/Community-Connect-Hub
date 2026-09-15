import { Component, OnInit } from '@angular/core';
import { AddSubjectComponent } from '../add-subject-component/add-subject-component';
import { IndicatorsService } from '../../../services/com.schools/indicators.service';
import { Subject } from '../../../models/school-data.models';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-subjects-list-component',
  imports: [AddSubjectComponent, CommonModule],
  templateUrl: './subjects-list-component.html',
  styleUrl: './subjects-list-component.css',
})
export class SubjectsListComponent implements OnInit{

  ngOnInit(): void {
  this.loadSubjects();
}
constructor(private indicatorsService: IndicatorsService) {}

subjects: Subject[] = [];
loadSubjects() {
  const school = localStorage.getItem('school');
  if (school) {
    const parsedSchool = JSON.parse(school);
    const schoolCode = parsedSchool.schoolCode; // or parsedSchool.id depending on your schema

    this.indicatorsService.getSubjects(schoolCode).subscribe({
      next: (data) => this.subjects = data,
      error: (err) => console.error('Error fetching subjects:', err)
    });
  }
}
}