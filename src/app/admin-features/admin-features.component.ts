// src/app/admin-features/admin-features.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';
import { feature } from 'src/models/feature';
import { AuthService } from 'src/service/auth.service';
import { FeatureService } from 'src/service/feature.service';

@Component({
  selector: 'app-admin-features',
  templateUrl: './admin-features.component.html',
  styleUrls: ['./admin-features.component.css']
})
export class AdminFeaturesComponent implements OnInit {
  features: feature[] = [];
  newFeature: feature = { id: '', titre: '', description: '', icon_class: '' };
  editingFeature: feature | null = null;
  deletingFeature: feature | null = null;
  
  profileForm: FormGroup;
  currentUser: any = null;
  
  // Modales Bootstrap
  addModal: Modal | null = null;
  editModal: Modal | null = null;
  deleteModal: Modal | null = null;

  constructor(
    private featureService: FeatureService,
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
    this.loadFeatures();
    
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
    
    // Initialiser les modales après le chargement de la page
    setTimeout(() => {
      this.initModals();
    }, 500);
  }

  initModals(): void {
    // Initialiser les modales Bootstrap
    const addModalEl = document.getElementById('addFeatureModal');
    if (addModalEl) {
      this.addModal = new Modal(addModalEl);
      console.log('Modale d\'ajout initialisée');
    } else {
      console.error("Modal d'ajout non trouvée dans le DOM");
    }

    const editModalEl = document.getElementById('editFeatureModal');
    if (editModalEl) {
      this.editModal = new Modal(editModalEl);
      console.log('Modale d\'édition initialisée');
    } else {
      console.error("Modal d'édition non trouvée dans le DOM");
    }

    const deleteModalEl = document.getElementById('deleteFeatureModal');
    if (deleteModalEl) {
      this.deleteModal = new Modal(deleteModalEl);
      console.log('Modale de suppression initialisée');
    } else {
      console.error("Modal de suppression non trouvée dans le DOM");
    }
  }

  loadFeatures(): void {
    this.featureService.GetAllfeature().subscribe({
      next: (data: feature[]) => {
        this.features = data;
        console.log('Fonctionnalités chargées:', this.features);
      },
      error: (error: any) => {
        console.error('Erreur lors du chargement des fonctionnalités:', error);
      }
    });
  }

  openAddModal(): void {
    // Réinitialiser le formulaire d'ajout
    this.newFeature = { id: '', titre: '', description: '', icon_class: '' };
    
    if (this.addModal) {
      this.addModal.show();
    } else {
      console.error("La modale d'ajout n'est pas initialisée");
      this.initModals();
      setTimeout(() => {
        if (this.addModal) this.addModal.show();
      }, 100);
    }
  }

  cancelAdd(): void {
    this.newFeature = { id: '', titre: '', description: '', icon_class: '' };
    if (this.addModal) {
      this.addModal.hide();
    }
  }

  addFeature(): void {
    if (this.newFeature.titre && this.newFeature.description) {
      // Générer un ID unique si nécessaire
      if (!this.newFeature.id) {
        this.newFeature.id = Date.now().toString();
      }
      
      console.log('Ajout de la fonctionnalité:', this.newFeature);
      
      this.featureService.addfeature(this.newFeature).subscribe({
        next: () => {
          console.log('Fonctionnalité ajoutée avec succès');
          this.loadFeatures();
          this.newFeature = { id: '', titre: '', description: '', icon_class: '' };
          if (this.addModal) this.addModal.hide();
        },
        error: (error: any) => {
          console.error('Erreur lors de l\'ajout:', error);
        }
      });
    } else {
      alert('Veuillez remplir tous les champs obligatoires');
    }
  }

  editFeature(feature: feature): void {
    console.log('Ouverture de la modale d\'édition pour:', feature);
    this.editingFeature = { ...feature };
    
    if (this.editModal) {
      this.editModal.show();
    } else {
      console.error("La modale d'édition n'est pas initialisée");
      this.initModals();
      setTimeout(() => {
        if (this.editModal) this.editModal.show();
      }, 100);
    }
  }

  openDeleteModal(feature: feature): void {
    console.log('Ouverture de la modale de suppression pour:', feature);
    this.deletingFeature = { ...feature };
    
    if (this.deleteModal) {
      this.deleteModal.show();
    } else {
      console.error("La modale de suppression n'est pas initialisée");
      this.initModals();
      setTimeout(() => {
        if (this.deleteModal) this.deleteModal.show();
      }, 100);
    }
  }

  cancelEdit(): void {
    this.editingFeature = null;
    if (this.editModal) {
      this.editModal.hide();
    }
  }

  cancelDelete(): void {
    this.deletingFeature = null;
    if (this.deleteModal) {
      this.deleteModal.hide();
    }
  }

  updateFeature(): void {
    if (this.editingFeature && this.editingFeature.id) {
      this.featureService.updatefeature(this.editingFeature.id, this.editingFeature).subscribe({
        next: () => {
          console.log('Fonctionnalité mise à jour avec succès');
          this.loadFeatures();
          this.editingFeature = null;
          if (this.editModal) this.editModal.hide();
        },
        error: (error: any) => {
          console.error('Erreur lors de la mise à jour:', error);
        }
      });
    } else {
      alert('Erreur: Fonctionnalité invalide ou ID manquant');
    }
  }

  confirmDelete(): void {
    if (this.deletingFeature && this.deletingFeature.id) {
      this.featureService.deleteFeatureById(this.deletingFeature.id).subscribe({
        next: () => {
          console.log('Fonctionnalité supprimée avec succès');
          this.loadFeatures();
          this.deletingFeature = null;
          if (this.deleteModal) this.deleteModal.hide();
        },
        error: (error: any) => {
          console.error('Erreur lors de la suppression:', error);
        }
      });
    } else {
      alert('Erreur: Fonctionnalité invalide ou ID manquant');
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
}






