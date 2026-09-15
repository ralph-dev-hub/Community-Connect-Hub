import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private baseUrl = 'http://localhost:3000/api/v1/login';

  constructor(private http: HttpClient) {}

  login(regId: string, password: string, schoolCode: string): Observable<any> {
  return this.http.post<any>(this.baseUrl, {
    regId,
    password,
    schoolCode
  }
  , {
    headers: { 'Content-Type': 'application/json' }
  });
}


}
