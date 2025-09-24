import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/service/auth.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  email: string = '';
  password: string = '';
  returnUrl: string = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Récupérer l'URL de retour des paramètres de requête
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  sub(): void {
    this.authService.signInWithEmailAndPassword(this.email, this.password)
      .then((userCredential) => {
        if (userCredential.user?.email === 'admin@gmail.com') {
          // Si un returnUrl existe, rediriger vers celui-ci
          if (this.returnUrl && this.returnUrl !== '/') {
            this.router.navigate([this.returnUrl]);
          } else {
            this.router.navigate(['/admin']);
          }
        } else {
          // Si un returnUrl existe, rediriger vers celui-ci
          if (this.returnUrl && this.returnUrl !== '/') {
            this.router.navigate([this.returnUrl]);
          } else {
            this.router.navigate(['/home']);
          }
        }
      })
      .catch(error => {
        console.error("Erreur de connexion", error.message);
        alert("Erreur de connexion : " + error.message);
      });
  }
}