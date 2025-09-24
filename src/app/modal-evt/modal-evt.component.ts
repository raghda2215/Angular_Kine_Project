import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-modal-evt',
  templateUrl: './modal-evt.component.html',
  styleUrls: ['./modal-evt.component.css']
})
export class ModalEvtComponent implements OnInit {
  form: FormGroup;
  isEditMode: boolean = false;
  selectedFile: File | null = null;
  imagePreview: string | null = null;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ModalEvtComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dateAdapter: DateAdapter<Date>
  ) {
    // Initialiser le formulaire
    this.form = this.fb.group({
      nom: ['', Validators.required],
      specialite: ['', Validators.required],
      employee: [null, Validators.required],
      photo: ['']
    });

    // Configurer le format de date français
    this.dateAdapter.setLocale('fr');
  }

  ngOnInit(): void {
    console.log('Data reçue dans le modal:', this.data);
    
    // Si des données sont passées, c'est un mode édition
    if (this.data) {
      this.isEditMode = true;
      
      // Récupérer les données du membre à éditer
      const membre = this.data.membre || this.data;
      
      // Convertir la chaîne de date en objet Date si nécessaire
      let employeeDate = null;
      
      if (membre.employee) {
        if (typeof membre.employee === 'string') {
          // Si c'est une chaîne, convertir en Date
          employeeDate = new Date(membre.employee);
        } else if (membre.employee instanceof Date) {
          // Si c'est déjà une Date, l'utiliser directement
          employeeDate = membre.employee;
        } else {
          // Si c'est un timestamp ou autre format, essayer de le convertir
          employeeDate = new Date(membre.employee);
        }
      }
      
      console.log('Date d\'embauche récupérée:', membre.employee);
      console.log('Date d\'embauche convertie:', employeeDate);
      
      // Conserver l'image existante
      if (membre.photo) {
        this.imagePreview = membre.photo;
      }
      
      // Mettre à jour le formulaire avec les valeurs existantes
      this.form.patchValue({
        nom: membre.nom || '',
        specialite: membre.specialite || '',
        employee: employeeDate,
        photo: membre.photo || ''
      });
      
      console.log('Formulaire après patch:', this.form.value);
    }
  }

  onFileSelected(event: Event): void {
    const fileInput = event.target as HTMLInputElement;
    if (fileInput.files && fileInput.files.length > 0) {
      this.selectedFile = fileInput.files[0];
      
      // Prévisualiser l'image
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
        this.form.patchValue({ photo: this.imagePreview });
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      const formData = this.form.value;
      
      // Si nous sommes en mode édition, conserver l'ID existant
      if (this.isEditMode && this.data) {
        const membre = this.data.membre || this.data;
        formData.id = membre.id;
        
        // Si aucune nouvelle image n'a été sélectionnée, conserver l'image existante
        if (!this.selectedFile && membre.photo) {
          formData.photo = membre.photo;
        }
      }
      
      // Si des réseaux sociaux existaient, les conserver
      if (this.isEditMode && this.data) {
        const membre = this.data.membre || this.data;
        if (membre.socials) {
          formData.socials = membre.socials;
        }
      }
      
      console.log('Données soumises:', formData);
      this.dialogRef.close(formData);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}



