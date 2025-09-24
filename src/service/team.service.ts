import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { team } from 'src/models/team';

@Injectable({
  providedIn: 'root'
})
export class TeamService {

  GetAllTeams():Observable<team[]>{ 
    return this.http.get<team[]>('http://localhost:3000/teams')
}
addTeam(team:team):Observable<void>{ 
  return this.http.post<void>('http://localhost:3000/teams',team)
}
deleteTeamByName(nom:string):Observable<void>{
  return this.http.delete<void>(`http://localhost:3000/teams/${nom}`)
}
getTeamByName(nom:string):Observable<team>{ 
  return this.http.get<team>(`http://localhost:3000/teams/${nom}`)
}
updateTeam(nom:string,team:team):Observable<void>{ 
  return this.http.put<void>(`http://localhost:3000/teams/${nom}`,team)
}

constructor(private http:HttpClient) { }
}
