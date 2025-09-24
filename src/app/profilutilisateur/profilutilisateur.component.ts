import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';
import { AuthService } from 'src/service/auth.service';

@Component({
  selector: 'app-profilutilisateur',
  templateUrl: './profilutilisateur.component.html',
  styleUrls: ['./profilutilisateur.component.css']
})
export class ProfilutilisateurComponent {
  profileForm: FormGroup;
  currentUser: any = null;
  private successModal: Modal | null = null;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.profileForm = this.fb.group({
      displayName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      photoURL: [''],
      password: [''] 
    });
  }

  ngOnInit() {
    this.authService.getCurrentUser().subscribe(user => {
      if (user) {
        this.currentUser = user;
        this.profileForm.patchValue({
          displayName: user.displayName ?? '',
          email: user.email ?? '',
          photoURL: user.photoURL ?? ''
        });
      } else {
        // Rediriger vers la page de connexion si l'utilisateur n'est pas connecté
        this.router.navigate(['/login']);
      }
    });
  }

  async onUpdateProfile() {
    if (this.profileForm.valid && this.currentUser) {
      try {
        const { displayName, photoURL, password } = this.profileForm.value;

        // Mettre à jour le profil (nom et photo)
        await this.currentUser.updateProfile({
          displayName,
          photoURL
        });

        // Mettre à jour le mot de passe si fourni et valide
        if (password && password.length >= 6) {
          await this.currentUser.updatePassword(password);
        }

        // Afficher la modale de succès
        this.showSuccessModal();
      } catch (error) {
        console.error('Erreur lors de la mise à jour du profil', error);
        alert('Une erreur est survenue lors de la mise à jour du profil.');
      }
    }
  }

  resetForm() {
    // Réinitialiser le formulaire avec les valeurs actuelles de l'utilisateur
    if (this.currentUser) {
      this.profileForm.patchValue({
        displayName: this.currentUser.displayName ?? '',
        email: this.currentUser.email ?? '',
        photoURL: this.currentUser.photoURL ?? '',
        password: ''
      });
    }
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

  // Méthode pour afficher la modale de succès
  showSuccessModal(): void {
    const modalElement = document.getElementById('successModal');
    if (modalElement) {
      this.successModal = new Modal(modalElement);
      this.successModal.show();
    } else {
      console.error("Élément modal non trouvé");
      // Fallback si la modale n'est pas trouvée
      alert('Profil mis à jour avec succès ✅');
    }
  }
}                   


