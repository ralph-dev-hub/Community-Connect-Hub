import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subject } from '../../../models/school-data.models';
import { IndicatorsService } from '../../../services/com.schools/indicators.service';

@Component({
  selector: 'app-add-subject-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-subject-component.html',
  styleUrl: './add-subject-component.css',
})
export class AddSubjectComponent implements OnInit {
 
  successMessage: string | null = null;
errorMessage: string | null = null

 newSubject: Subject = {
  id: '',
  schoolCode: '',
  name: '',
  class_level: '',
  status: ''
  };

ngOnInit(): void {
  const school = localStorage.getItem('school');
  if (school) {
    const parsedSchool = JSON.parse(school);
    this.newSubject.schoolCode = parsedSchool.schoolCode; 
    // or parsedSchool.id depending on your backend schema
  }
}
  constructor(private indicatorsService: IndicatorsService) {}

onAddSubject() {
  this.indicatorsService.addSubject(this.newSubject).subscribe({
    next: (res) => {
      if (res.success) {
        this.successMessage = res.message || 'Subject added successfully';
        this.errorMessage = null;
        this.newSubject = new Subject(); // reset form
      } else {
        this.errorMessage = res.message || 'Failed to add subject';
        this.successMessage = null;
      }
    },
    error: (err) => {
      this.errorMessage = 'Error adding subject. Please try again.';
      this.successMessage = null;
      console.error('Error adding subject:', err);
    }
  });
}
}
