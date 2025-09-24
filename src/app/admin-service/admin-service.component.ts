import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Modal } from 'bootstrap';
import { service } from 'src/models/service';
import { OffreService } from 'src/service/offre.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from 'src/service/auth.service';

@Component({
  selector: 'app-admin-service',
  templateUrl: './admin-service.component.html',
  styleUrls: ['./admin-service.component.css']
})
export class AdminServiceComponent implements OnInit {
  services: service[] = [];
  newService: service = { id: '', titre: '', description: '', photo: '' };
  editingService: service | null = null;
  deletingService: service | null = null;

  selectedFile: File | null = null;
  selectedFileName: string = '';
  
  // Ajout du FormGroup pour le profil
  profileForm: FormGroup;
  currentUser: any = null;

  // Références aux modales Bootstrap
  addModal: Modal | null = null;
  editModal: Modal | null = null;
  deleteModal: Modal | null = null;

  constructor(
    private offreService: OffreService, 
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    // Initialisation du FormGroup
    this.profileForm = this.fb.group({
      displayName: [''],
      email: [''],
      photoURL: ['']
    });
  }

  ngOnInit(): void {
    this.loadServices();
    
    // Récupération des informations de l'utilisateur connecté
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
    const addModalEl = document.getElementById('addServiceModal');
    if (addModalEl) {
      this.addModal = new Modal(addModalEl);
    } else {
      console.error("Modal d'ajout non trouvée dans le DOM");
    }

    const editModalEl = document.getElementById('editServiceModal');
    if (editModalEl) {
      this.editModal = new Modal(editModalEl);
    } else {
      console.error("Modal d'édition non trouvée dans le DOM");
    }

    const deleteModalEl = document.getElementById('deleteServiceModal');
    if (deleteModalEl) {
      this.deleteModal = new Modal(deleteModalEl);
    } else {
      console.error("Modal de suppression non trouvée dans le DOM");
    }
  }

  loadServices(): void {
    this.offreService.GetAllService().subscribe(data => {
      this.services = data;
      console.log('Services chargés:', this.services);
    });
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.selectedFileName = file.name;
      
      // Créer une URL pour prévisualiser l'image
      const reader = new FileReader();
      reader.onload = (e: any) => {
        if (this.editingService) {
          this.editingService.photo = e.target.result;
        } else {
          this.newService.photo = e.target.result;
        }
      };
      reader.readAsDataURL(file);
    }
  }

  // Ouvrir la modale d'ajout
  openAddModal(): void {
    this.newService = { id: '', titre: '', description: '', photo: '' };
    this.selectedFile = null;
    this.selectedFileName = '';
    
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

  // Ajouter un service
  addService(): void {
    if (this.newService.titre && this.newService.description) {
      // Générer un ID unique si nécessaire
      if (!this.newService.id) {
        this.newService.id = Date.now().toString();
      }
      
      // Si une image a été sélectionnée, utiliser son URL
      if (this.selectedFile) {
        // Dans un environnement réel, vous devriez télécharger le fichier sur un serveur
        // Pour l'instant, nous utilisons simplement le nom du fichier
        if (!this.newService.photo) {
          this.newService.photo = 'assets/images/' + this.selectedFileName;
        }
      }

      console.log('Ajout du service:', this.newService);
      
      this.offreService.addService(this.newService).subscribe({
        next: () => {
          console.log('Service ajouté avec succès');
          this.loadServices();
          this.newService = { id: '', titre: '', description: '', photo: '' };
          this.selectedFile = null;
          this.selectedFileName = '';
          if (this.addModal) this.addModal.hide();
        },
        error: (err) => {
          console.error('Erreur lors de l\'ajout du service:', err);
        }
      });
    } else {
      alert('Veuillez remplir tous les champs obligatoires');
    }
  }

  // Ouvrir modale édition
  openEditModal(service: service): void {
    console.log('Ouverture de la modale d\'édition pour:', service);
    this.editingService = { ...service };
    this.selectedFile = null;
    this.selectedFileName = '';
    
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

  // Modifier service
  updateService(): void {
    if (this.editingService && this.editingService.id) {
      // Si une nouvelle image a été sélectionnée
      if (this.selectedFile && !this.editingService.photo.includes('data:image')) {
        this.editingService.photo = 'assets/images/' + this.selectedFileName;
      }

      console.log('Mise à jour du service:', this.editingService);
      
      this.offreService.updateService(this.editingService.id, this.editingService).subscribe({
        next: () => {
          console.log('Service mis à jour avec succès');
          this.loadServices();
          this.editingService = null;
          this.selectedFile = null;
          this.selectedFileName = '';
          if (this.editModal) this.editModal.hide();
        },
        error: (err) => {
          console.error('Erreur lors de la mise à jour du service:', err);
        }
      });
    } else {
      alert('Erreur: Service invalide ou ID manquant');
    }
  }

  // Ouvrir modale suppression
  openDeleteModal(service: service): void {
    console.log('Ouverture de la modale de suppression pour:', service);
    this.deletingService = { ...service };
    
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

  // Annuler suppression
  cancelDelete(): void {
    this.deletingService = null;
    if (this.deleteModal) this.deleteModal.hide();
  }

  // Confirmer suppression
  confirmDelete(): void {
    if (this.deletingService && this.deletingService.id) {
      console.log('Suppression du service:', this.deletingService);
      
      this.offreService.deletServiceById(this.deletingService.id).subscribe({
        next: () => {
          console.log('Service supprimé avec succès');
          this.loadServices();
          this.deletingService = null;
          if (this.deleteModal) this.deleteModal.hide();
        },
        error: (err) => {
          console.error('Erreur lors de la suppression du service:', err);
        }
      });
    } else {
      alert('Erreur: Service invalide ou ID manquant');
    }
  }
  
  // Méthode logout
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



