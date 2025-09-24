import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Rendezvous } from 'src/models/rendezvous';


@Injectable({
  providedIn: 'root'
})
export class RendezvousService {

  constructor(private http: HttpClient) {}

  addRendezvous(rendezvous: Rendezvous): Observable<void> {
    return this.http.post<void>('http://localhost:3000/rendezvous', rendezvous);
  }
  getAllRendezvous(): Observable<Rendezvous[]> {
    return this.http.get<Rendezvous[]>('http://localhost:3000/rendezvous');
  }
  
  deleteRendezvous(id: number): Observable<void> {
    return this.http.delete<void>(`http://localhost:3000/rendezvous/${id}`);
  }
  
  updateRendezvous(rdv: Rendezvous): Observable<void> {
    return this.http.put<void>(`http://localhost:3000/rendezvous/${rdv.id}`, rdv);
  }
}
