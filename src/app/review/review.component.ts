import { Component, OnInit, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { review } from 'src/models/review';
import { AuthService } from 'src/service/auth.service';
import { ReviewService } from 'src/service/review.service';

declare var $: any;

@Component({
  selector: 'app-review',
  templateUrl: './review.component.html',
  styleUrls: ['./review.component.css']
})
export class ReviewComponent implements OnInit, AfterViewInit {
  reviews: review[] = [];

  constructor(
    private reviewService: ReviewService,
    private cdr: ChangeDetectorRef,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getReviews();
  }

  getReviews(): void {
    this.reviewService.GetAllReviews().subscribe(
      (data) => {
        console.log('Données des avis:', data);
        if (data && data.length) {
          this.reviews = data;
          this.initializeCarousel(); 
        } else {
          console.error('Aucun avis trouvé');
        }
        this.cdr.detectChanges();
      },
      (error) => {
        console.error('Erreur lors de la récupération des avis:', error);
      }
    );
  }

  initializeCarousel() {
    setTimeout(() => {
      $('.owl-carousel').owlCarousel({
        items: 1,
        loop: true,
        center: true,
        margin: 0,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        navText: [
          '<i class="fas fa-arrow-left"></i>',
          '<i class="fas fa-arrow-right"></i>',
        ],
        responsive: {
          0: {
            items: 1,
          },
        },
      });
    }, 0);
  }

  ngAfterViewInit() {
  }

  checkLoginAndRedirect(): void {
    // Rediriger directement vers la page de login
    this.router.navigate(['/login']);
  }
}  






