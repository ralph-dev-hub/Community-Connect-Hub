import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

export interface ChatResponse {
  reply?: string;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  // Update this URL to match where your PHP script is served
  private phpApiUrl = 'http://localhost/isilo-web/api/v1/chat.php'; // e.g. 'https://yourdomain.com/api/chat.php'

  constructor(private http: HttpClient) {}

  sendPrompt(userMessage: string): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(this.phpApiUrl, { message: userMessage }).pipe(
      catchError(error => {
        console.error('Error connecting to PHP Chatbot backend:', error);
        return of({ reply: 'Sorry, I am unable to connect to the server right now.' });
      })
    );
  }
}