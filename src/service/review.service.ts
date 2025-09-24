import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { review } from 'src/models/review';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private apiUrl = 'http://localhost:3000/reviews';

  constructor(private http: HttpClient) { }

  GetAllReviews(): Observable<review[]> { 
    return this.http.get<review[]>(this.apiUrl);
  }

  deleteReview(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  addReview(review: review): Observable<review> {
    return this.http.post<review>(this.apiUrl, review);
  }
}

