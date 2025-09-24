import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { service } from 'src/models/service';

@Injectable({
  providedIn: 'root'
})
export class OffreService {

  GetAllService():Observable<service[]>{ 
     return this.http.get<service[]>('http://localhost:3000/services')
 }
 addService(service:service):Observable<void>{ 
   return this.http.post<void>('http://localhost:3000/services',service)
 }
deletServiceById(id:string):Observable<void>{
  return this.http.delete<void>(`http://localhost:3000/services/${id}`)
}
getSserviceById(id:string):Observable<service>{ 
  return this.http.get<service>(`http://localhost:3000/services/${id}`)
}
updateService(id:string,service:service):Observable<void>{ 
  return this.http.put<void>(`http://localhost:3000/services/${id}`,service)
}

 
 constructor(private http:HttpClient) { }
}
