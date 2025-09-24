import { Component, OnInit } from '@angular/core';
import { RendezvousService } from 'src/service/rendezvous.service';
import { Rendezvous } from 'src/models/rendezvous';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { AuthService } from 'src/service/auth.service';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-rendezvous',
  templateUrl: './rendezvous.component.html',
})
export class RendezvousComponent implements OnInit {
  userName: string = '';
  userPhotoURL: string = '';
  userEmail: string = '';

  rendezvous: Rendezvous = {
    firstName: '',
    email: '',
    phone: '',
    gender: '',
    date: '',
    department: '',
    comments: ''
  };

  videoUrl: SafeResourceUrl = '';
  
  // Référence à la modale de succès
  private successModal: Modal | null = null;

  constructor(
    private rendezvousService: RendezvousService,
    private sanitizer: DomSanitizer,
    private authService: AuthService,
    private router: Router
  ) {}

  openVideo(url: string) {
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url + '?autoplay=1');
  }

  onSubmit() {
    this.authService.isLoggedIn().then(isLogged => {
      if (!isLogged) {
        alert('Veuillez vous connecter pour prendre un rendez-vous.');
        this.router.navigate(['/login']);
        return;
      }

      // Assurer que l'email et le nom du rendez-vous sont ceux de l'utilisateur connecté
      this.rendezvous.email = this.userEmail;
      this.rendezvous.firstName = this.userName;

      this.rendezvousService.addRendezvous(this.rendezvous).subscribe({
        next: () => {
          // Afficher la modale de succès au lieu d'une alerte
          this.showSuccessModal();
        },
        error: (err) => {
          console.error(err);
          alert("Erreur lors de l'ajout du rendez-vous");
        }
      });
    });
  }

  ngOnInit(): void {
    this.authService.isLoggedIn().then(isLoggedIn => {
      if (!isLoggedIn) {
        this.router.navigate(['/login']);
      } else {
        this.authService.getCurrentUser().subscribe(user => {
          if (user) {
            this.userName = user.displayName || 'Utilisateur';
            this.userPhotoURL = user.photoURL || '';
            this.userEmail = user.email || '';
            
            // Pré-remplir les champs du formulaire
            this.rendezvous.email = this.userEmail;
            this.rendezvous.firstName = this.userName;
          }
        });
      }
    });
  }

  // Méthode pour afficher la modale de succès
  showSuccessModal(): void {
    const modalElement = document.getElementById('successModal');
    if (modalElement) {
      this.successModal = new Modal(modalElement);
      this.successModal.show();
    } else {
      console.error("Élément modal non trouvé");
      // Fallback si la modale n'est pas trouvée
      alert('Rendez-vous ajouté avec succès !');
      this.resetForm();
    }
  }

  checkLoginAndRedirect(): void {
    this.authService.isLoggedIn().then(isLoggedIn => {
      if (!isLoggedIn) {
        this.router.navigate(['/login']);
      } else {
        this.router.navigate(['/rendezvous']);
      }
    });
  }

  // Méthode pour retourner à l'accueil après avoir réinitialisé le formulaire
  returnToHome(): void {
    // Fermer la modale
    if (this.successModal) {
      this.successModal.hide();
    }
    
    // Réinitialiser le formulaire
    this.resetForm();
    
    // Rediriger vers la page d'accueil
    this.router.navigate(['/rendezvous']);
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

  private resetForm() {
    this.rendezvous = {
      firstName: this.userName,  // Conserver le nom de l'utilisateur
      email: this.userEmail,     // Conserver l'email de l'utilisateur
      phone: '',
      gender: '',
      date: '',
      department: '',
      comments: ''
    };
  }
}



