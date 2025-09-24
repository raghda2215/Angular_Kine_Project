import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { RendezvousService } from 'src/service/rendezvous.service';
import { Rendezvous } from 'src/models/rendezvous';
import { AuthService } from 'src/service/auth.service';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';


@Component({
  selector: 'app-admin-rendezvous',
  templateUrl: './admin-rendezvous.component.html',
  styleUrls: ['./admin-rendezvous.component.css']
})
export class AdminRendezvousComponent implements OnInit {
  rendezvousList: Rendezvous[] = [];
  editingRendezvous: Rendezvous | null = null;
  deletingRendezvous: Rendezvous | null = null;
  profileForm: FormGroup;
  currentUser: any;
  
  // Références aux modales Bootstrap
  private editModal: Modal | null = null;
  private deleteModal: Modal | null = null;

  constructor(
    private rendezvousService: RendezvousService,
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.profileForm = this.fb.group({
      displayName: [''],
      email: [''],
      photoURL: ['']
    });
  }

  ngOnInit(): void {
    this.getRendezvous();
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

  getRendezvous(): void {
    this.rendezvousService.getAllRendezvous().subscribe(data => {
      this.rendezvousList = data;
    });
  }

  openEditModal(rdv: Rendezvous): void {
    this.editingRendezvous = { ...rdv }; // Clone pour éviter modifications directes
    
    // Initialiser et ouvrir la modale d'édition
    setTimeout(() => {
      const modalElement = document.getElementById('editModal');
      if (modalElement) {
        this.editModal = new Modal(modalElement);
        this.editModal.show();
      }
    });
  }

  openDeleteModal(rdv: Rendezvous): void {
    this.deletingRendezvous = rdv;
    
    // Initialiser et ouvrir la modale de suppression
    setTimeout(() => {
      const modalElement = document.getElementById('deleteModal');
      if (modalElement) {
        this.deleteModal = new Modal(modalElement);
        this.deleteModal.show();
      }
    });
  }

  updateRendezvous(): void {
    if (this.editingRendezvous?.id) {
      this.rendezvousService.updateRendezvous(this.editingRendezvous).subscribe({
        next: () => {
          // Fermer la modale
          if (this.editModal) {
            this.editModal.hide();
          }
          this.editingRendezvous = null;
          this.getRendezvous();
        },
        error: (error) => {
          console.error('Erreur lors de la mise à jour du rendez-vous:', error);
        }
      });
    }
  }

  confirmDelete(): void {
    if (this.deletingRendezvous?.id) {
      this.rendezvousService.deleteRendezvous(this.deletingRendezvous.id).subscribe({
        next: () => {
          // Fermer la modale
          if (this.deleteModal) {
            this.deleteModal.hide();
          }
          this.deletingRendezvous = null;
          this.getRendezvous();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression du rendez-vous:', error);
        }
      });
    }
  }

  cancelEdit(): void {
    this.editingRendezvous = null;
    // Fermer la modale
    if (this.editModal) {
      this.editModal.hide();
    }
  }
  closeDeleteModal(): void {
    if (this.deleteModal) {
      this.deleteModal.hide();
    }
    this.deletingRendezvous = null;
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
}

