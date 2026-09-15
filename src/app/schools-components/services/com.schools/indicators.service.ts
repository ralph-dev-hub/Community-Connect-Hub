import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Subject } from '../../models/school-data.models';
import { Guardian } from '../../models/student-data.model';

@Injectable({
  providedIn: 'root'
})
export class IndicatorsService {
  private apiUrl = 'https://www.isilolinkhub.co.zw/api/schools/indicators'; // adjust to your backend path

  constructor(private http: HttpClient) {}

  // Add new subject
  addSubject(subject: Subject): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/addSubject.php`, subject);
  }

  // Get all subjects
getSubjects(schoolCode: string): Observable<Subject[]> {
  return this.http.get<Subject[]>(`${this.apiUrl}/subjects/getSubjects.php?schoolCode=${schoolCode}`);
}

addGuardian(guardian: Guardian): Observable<any> {
  return this.http.post<any>(`${this.apiUrl}/guardians/addGuardian.php`, guardian);
}

getGuardian(studentId: string): Observable<Guardian[]> {
  return this.http.get<Guardian[]>(`${this.apiUrl}/guardians/getGuardians.php?studentId=${studentId}`); 
}
}
