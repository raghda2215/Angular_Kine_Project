import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  getAllStats() {
    return forkJoin({
      teams: this.http.get<any[]>(`${this.baseUrl}/teams`),
      services: this.http.get<any[]>(`${this.baseUrl}/services`),
      reviews: this.http.get<any[]>(`${this.baseUrl}/reviews`),
      rendezvous: this.http.get<any[]>(`${this.baseUrl}/rendezvous`)
    });
  }
}