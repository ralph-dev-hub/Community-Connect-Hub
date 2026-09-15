import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';



// Interfaces (from earlier models)
import { School } from '../../models/school-data.models';
import { SchoolClass } from '../../models/class-data.models';

@Injectable({
  providedIn: 'root'
})
export class SchoolService {
  baseUrl = 'http://localhost:3000/api/v1';

  constructor(private http: HttpClient) { }

  getSchools(): Observable<School[]> {
    return this.http.get<School[]>(this.baseUrl + '/getSchools');
  }

  addClass(classData: SchoolClass): Observable<any> {
    return this.http.post(`${this.baseUrl}/classes/addClass`, classData);
  }

  getClassesBySchool(schoolCode: string): Observable<SchoolClass[]> {
    return this.http.get<SchoolClass[]>(`${this.baseUrl}/getClassesBySchool?schoolCode=${schoolCode}`);
  }

getClassLearners(schoolCode: string, progressLevel: string, className: string): Observable<any> {
  return this.http.post<any>(`${this.baseUrl}/classes/getClassLearners`, {
    schoolCode,
    progressLevel,
    className
  });
}

saveAttendanceRecord(record: any) {
  return this.http.post<any>(`${this.baseUrl}/classes/saveAttendance`, record, {
  headers: { 'Content-Type': 'application/json' }
})
}

getLearnerAttendance(schoolCode: string, progressLevel: string, className: string,studentId: string
): Observable<any> {
  return this.http.post<any>(`${this.baseUrl}/classes/getLearnerAttendance`, {
    schoolCode,
    progressLevel,
    className,
    studentId
  });
}



}

