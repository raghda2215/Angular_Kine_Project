import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { feature } from 'src/models/feature';

@Injectable({
  providedIn: 'root'
})
export class FeatureService {
  GetAllfeature():Observable<feature[]>{ 
     return this.http.get<feature[]>('http://localhost:3000/features')
 }
 addfeature(feature:feature):Observable<void>{ 
   return this.http.post<void>('http://localhost:3000/features',feature)
 }
 deleteFeatureById(id:string):Observable<void>{
  return this.http.delete<void>(`http://localhost:3000/features/${id}`)
}
deletfeatureById(id:string):Observable<feature>{ 
  return this.http.get<feature>(`http://localhost:3000/features/${id}`)
}
updatefeature(id:string,feature:feature):Observable<void>{ 
  return this.http.put<void>(`http://localhost:3000/features/${id}`,feature)
}

 
 constructor(private http:HttpClient) { }
}
