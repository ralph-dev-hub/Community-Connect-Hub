import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

/**
 * Shape of the data sent when a user books an appointment.
 *
 * The backend saves this payload into the appointments table and sends a
 * confirmation email to the user using the provided email address.
 */
export interface Appointment {
  id?: string;
  identity: string;
  preference: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  createdAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentsService {
  /**
   * Base URL for the appointment API.
   *
   * This project currently points to the production API host, but local
   * development can be switched to the local Node/Express API when required.
   */
  private baseUrl = 'https://isilolinkhub.co.zw/api/v1/appointments';

  constructor(private http: HttpClient) {}

  /** Create a new appointment booking. */
  saveAppointment(data: Appointment): Observable<any> {
    console.log('Saving appointment - service:', data);
    return this.http.post<any>(
      `${this.baseUrl}/createAppointment.php`,
      data,
      { headers: { 'Content-Type': 'application/json' } }
    );
  }

  /** Fetch all appointment records. */
  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.baseUrl}/getAppointments.php`);
  }

  /** Fetch a single appointment record by its id. */
  getAppointmentById(id: string): Observable<Appointment> {
    return this.http.get<Appointment>(`${this.baseUrl}/getAppointment.php?id=${id}`);
  }

  /** Update an existing appointment. */
  updateAppointment(id: string, data: Appointment): Observable<any> {
    return this.http.put<any>(`${this.baseUrl}/updateAppointment.php?id=${id}`, data);
  }

  /** Delete an appointment record. */
  deleteAppointment(id: string): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}/deleteAppointment.php?id=${id}`);
  }
}
