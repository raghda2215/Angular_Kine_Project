import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { team } from 'src/models/team';

@Injectable({
  providedIn: 'root'
})
export class EvtService {
  // Changement de l'URL pour utiliser 'teams' au lieu de 'team'
  private apiUrl = 'http://localhost:3000/teams';

  constructor(private http: HttpClient) {}

  getAllTeams(): Observable<team[]> {
    return this.http.get<team[]>(this.apiUrl);
  }

  addTeam(team: team): Observable<team> {
    return this.http.post<team>(this.apiUrl, team);
  }

  updateTeam(team: team): Observable<team> {
    const url = `${this.apiUrl}/${team.id}`;
    return this.http.put<team>(url, team);
  }

  deleteTeam(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getTeamById(id: string): Observable<team> {
    return this.http.get<team>(`${this.apiUrl}/${id}`);
  }
}






