import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/service/auth.service';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.component.html'
})
export class ProfilComponent implements OnInit {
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
      }
    });
  }

  async onUpdateProfile() {
    if (this.currentUser) {
      const { displayName, photoURL, password } = this.profileForm.value;

      await this.currentUser.updateProfile({
        displayName,
        photoURL
      });

      if (password && password.length >= 6) {
        await this.currentUser.updatePassword(password);
      }

      alert('Profil mis à jour avec succès ✅');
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


