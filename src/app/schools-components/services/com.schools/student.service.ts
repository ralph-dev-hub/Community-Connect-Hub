// student.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../../models/school-data.models';

@Injectable({ providedIn: 'root' })
export class StudentService {

  private baseUrl = 'http://localhost:3000/api/v1';

  constructor(private http: HttpClient) { }

  getStudents(schoolCode: string): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.baseUrl}/getStudents?schoolCode=${schoolCode}`);
  }

 addStudent(student: Student): Observable<any> {
  return this.http.post<any>(
    `${this.baseUrl}/addStudent`,   // <-- new endpoint for adding
    student,
    { headers: { 'Content-Type': 'application/json' } }
  );
}


  // New method: fetch single student by ID
  getStudentById(studentId: string): Observable<Student> {
    return this.http.get<Student>(`${this.baseUrl}/getStudentById?studentId=${studentId}`);
  }

  updateStudentById(student: Student): Observable<any> {
    return this.http.put<any>(
       `${this.baseUrl}/updateStudentById/${student.studentId}`, // <-- path param
      student,
      { headers: { 'Content-Type': 'application/json' } }
    );
  }



}
