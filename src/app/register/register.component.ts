import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/service/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  selectedFile!: File | null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.registerForm = this.fb.group({
      nomComplet: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      photoURL: ['']  // on garde photoURL pour l'instant
    });
  }

  onFileSelected(event: Event) {
    const fileInput = event.target as HTMLInputElement;
    if (fileInput.files && fileInput.files.length > 0) {
      this.selectedFile = fileInput.files[0];

      // Option 1 : Tu peux lire l'image comme URL temporaire
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.registerForm.patchValue({
          photoURL: e.target.result  // ça remplit le champ photoURL avec une base64 temporaire
        });
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  async onSubmit() {
    if (this.registerForm.valid) {
      const { email, password, nomComplet, photoURL } = this.registerForm.value;
      try {
        await this.authService.register(email, password, nomComplet, photoURL);
        console.log('Inscription réussie');
        this.router.navigate(['/login']);
      } catch (error) {
        console.error('Erreur d\'inscription:', error);
      }
    }
  }
}
