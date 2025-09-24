import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(public afAuth: AngularFireAuth) {}

 

  isAdmin(): Observable<boolean> {
    return this.getCurrentUser().pipe(
      map(user => user?.email === 'admin@gmail.com')
    );
  }

  signInWithEmailAndPassword(email: string, password: string) {
    return this.afAuth.signInWithEmailAndPassword(email, password);
  }

  signOut() {
    return this.afAuth.signOut();
  }
  async getCurrentUserPromise() {
    return await this.afAuth.currentUser;
  }
  
  getCurrentUser() {
    return this.afAuth.authState;
  }

  isLoggedIn(): Promise<boolean> {
    return this.afAuth.currentUser.then(user => !!user); // Vérifie si l'utilisateur est connecté
  }

  async register(email: string, password: string, nomComplet: string, photoURL: string) {
    const userCredential = await this.afAuth.createUserWithEmailAndPassword(email, password);
    const user = userCredential.user;

    if (user) {
      await user.updateProfile({
        displayName: nomComplet,
        photoURL: photoURL
      });
    }
  }
}


