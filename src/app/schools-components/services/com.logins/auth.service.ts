import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../../models/school-data.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/v1';

  constructor(private http: HttpClient) {}

  register(user: User): Observable<any> {
    // Send flat JSON payload
    return this.http.post(`${this.apiUrl}/signup`, {
      firstName: user.firstName,
      lastName: user.lastName,
      registrationId: user.registrationId,
      password: user.password
    });
  }

}

