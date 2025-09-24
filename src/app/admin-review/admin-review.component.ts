import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { review } from 'src/models/review';
import { AuthService } from 'src/service/auth.service';
import { ReviewService } from 'src/service/review.service';

@Component({
  selector: 'app-admin-review',
  templateUrl: './admin-review.component.html',
  styleUrls: ['./admin-review.component.css']
})
export class AdminReviewComponent {
  reviews: review[] = [];
    profileForm: FormGroup;
    currentUser: any = null; 

  constructor(private reviewService: ReviewService,private fb: FormBuilder, private authService: AuthService, private router: Router) { 
        this.profileForm = this.fb.group({
          displayName: ['', Validators.required],
          email: ['', [Validators.required, Validators.email]],
          photoURL: [''],
          password: [''] 
        });
  }

  ngOnInit(): void {
    // Appel à la méthode pour récupérer les reviews
    this.reviewService.GetAllReviews().subscribe((data: review[]) => {
      this.reviews = data;
    });
    this.authService.getCurrentUser().subscribe(user => {
      if (user) {
        this.currentUser = user;
        this.profileForm.patchValue({
          displayName: user.displayName ?? '',
          email: user.email ?? '',
          photoURL: user.photoURL ?? ''
        });
      }
    });
  }
  logout() {
    this.authService.signOut()
      .then(() => {
        console.log('Déconnexion réussie');
        this.router.navigate(['/login']);
      })
      .catch(error => {
        console.error('Erreur lors de la déconnexion', error);
      });
  }
  // Méthode pour supprimer une review
  deleteReview(id: string): void {
    this.reviewService.deleteReview(id).subscribe(() => {
      this.reviews = this.reviews.filter(review => review.id !== id);
    });
  }

}
