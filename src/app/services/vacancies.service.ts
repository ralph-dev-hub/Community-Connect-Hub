import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError, retry, shareReplay } from 'rxjs/operators';
import { Vacancy } from '../models/trade-linkages';
import { NetworkMember } from '../models/trade-linkages';

@Injectable({
  providedIn: 'root'
})
export class VacanciesService {
  private VacanciesApiUrl = 'https://isilolinkhub.co.zw/api/v1/linkages/vacancies.php';
  private ArtisansApiUrl = 'https://isilolinkhub.co.zw/api/v1/linkages/artisans.php';

  // Fallback dataset in case API server fails or returns empty
private fallbackVacancies: Vacancy[] = [
  {
    id: 'j1',
    title: 'Frontend Angular Developer',
    company: 'Isilo Link Hub Tech',
    category: 'Software Development',
    location: 'Harare / Remote',
    type: 'Contract',
    salary: '$600 - $1000 / mo',
    description: 'Looking for an Angular dev skilled in standalone components, NgRx, and Bootstrap 5.',
    responsibilities: '1. Develop responsive UI components in Angular.\n2. Integrate RESTful APIs and state management using NgRx.\n3. Collaborate with backend developers and designers.',
    qualifications: '1. Bachelor degree in Computer Science, IT, or related field.\n2. 2+ years of hands-on experience with Angular and TypeScript.\n3. Proficiency in Bootstrap 5 and CSS frameworks.',
    submission_steps: '1. Click "Visit Company Website" below.\n2. Review full vacancy details on the official employer site.\n3. Submit your application and CV directly to the hiring employer.',
    posted_date: '1 day ago',
    source_url: 'https://isilolinkhub.co.zw',
    status: 'active',
    created_at: 1726178766000
  }
];

private fallbackMembers: NetworkMember[] = [
    {
      id: '1',
      name: 'ISILO Tech & Research Team',
      title: 'Data & Market Research Specialist',
      role: 'research',
      phone: '+263779095453',
      ratings: 5.0,
      bio: 'Providing data collection, structured market analysis, and academic research support.',
      skills: ['Data Analytics', 'Market Research', 'Academic Writing'],
      location: 'Bulawayo'
    }
  ];

  constructor(private http: HttpClient) {}

  /**
   * Fetches job vacancies from the backend API.
   * Features: 1 retry attempt, error logging, and fallback mock data on error.
   */
  getVacancies(): Observable<Vacancy[]> {
    return this.http.get<Vacancy[]>(this.VacanciesApiUrl).pipe(
      retry(1), // Retry failed HTTP request once before handing off to catchError
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An unknown error occurred';
        
        if (error.error instanceof ErrorEvent) {
          // Client-side or network error
          errorMessage = `Network Error: ${error.error.message}`;
        } else {
          // Backend returned an unsuccessful status code (e.g., 404, 500)
          errorMessage = `Server Error [Status ${error.status}]: ${error.message}`;
        }

        console.error('VacanciesService:', errorMessage, error);

        // Return fallback data so the UI doesn't break
        return of(this.fallbackVacancies);
      })
    );
  }

getArtisans(): Observable<NetworkMember[]> {
    return this.http.get<NetworkMember[]>(this.ArtisansApiUrl).pipe(
      retry(1),
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An unknown error occurred';
        
        if (error.error instanceof ErrorEvent) {
          errorMessage = `Network Error: ${error.error.message}`;
        } else {
          errorMessage = `Server Error [Status ${error.status}]: ${error.message}`;
        }

        console.error('ArtisansService:', errorMessage, error);

        return of(this.fallbackMembers);
      })
    );
  }
  }
