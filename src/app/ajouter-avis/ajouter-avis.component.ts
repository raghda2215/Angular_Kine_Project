import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ReviewService } from 'src/service/review.service';
import { AuthService } from 'src/service/auth.service';

@Component({
  selector: 'app-ajouter-avis',
  templateUrl: './ajouter-avis.component.html',
  styleUrls: ['./ajouter-avis.component.css']  // Changé de .scss à .css
})
export class AjouterAvisComponent implements OnInit {
  // Variables pour stocker les informations de l'utilisateur
  userName: string = '';
  userPhotoURL: string = '';
  
  // Objet pour stocker les données du nouvel avis
  newReview: any = {
    nom: '',
    ville: '',
    note: 0,
    description: '',
    date: new Date(),
    photo: ''
  };

  constructor(
    private reviewService: ReviewService,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit() {
    this.authService.getCurrentUser().subscribe(user => {
      if (user) {
        this.userName = user.displayName || 'Utilisateur';
        this.userPhotoURL = user.photoURL || '';
        // Pré-remplir les champs de l'avis avec les informations de l'utilisateur
        this.newReview.nom = user.displayName || '';
        this.newReview.photo = user.photoURL || '';
      } else {
        this.router.navigate(['/login']);
      }
    });
  }

  onSubmitReview(form: NgForm) {
    if (form.valid) {
      // Ajouter la date actuelle
      this.newReview.date = new Date();
      
      // Envoyer l'avis au service
      this.reviewService.addReview(this.newReview).subscribe({
        next: (response) => {
          console.log('Avis ajouté avec succès', response);
          // Réinitialiser le formulaire
          form.resetForm();
          // Rediriger vers la page des avis
          this.router.navigate(['/review']);
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout de l\'avis', error);
        }
      });
    }
  }

  // Méthode pour rediriger vers la page des avis
  redirectToReviews() {
    this.router.navigate(['/review']);
  }

  // Méthode pour se déconnecter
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
}