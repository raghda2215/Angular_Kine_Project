import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Admin } from '../models/admin';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:3000'; 

  constructor(private http: HttpClient) { }

  getAdminProfile(): Observable<Admin> {
    return this.http.get<Admin>(`${this.apiUrl}/admin/profile`);
  }

  updateAdminProfile(adminData: Admin): Observable<Admin> {
    return this.http.put<Admin>(`${this.apiUrl}/admin/profile`, adminData);
  }
}