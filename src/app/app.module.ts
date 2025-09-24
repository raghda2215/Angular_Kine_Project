import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MatPseudoCheckboxModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { ReviewComponent } from './review/review.component';
import { ServiceComponent } from './service/service.component';
import { TeamComponent } from './team/team.component';
import { AdminComponent } from './admin/admin.component';
import { RendezvousComponent } from './rendezvous/rendezvous.component';
import { HomeComponent } from './home/home.component';
import { HttpClientModule } from '@angular/common/http';
import { ModalEvtComponent } from './modal-evt/modal-evt.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';
import { FeaturesComponent } from './features/features.component';
import { AdminServiceComponent } from './admin-service/admin-service.component';
import { ServiceDetailComponent } from './service-detail/service-detail.component';
import { AdminFeaturesComponent } from './admin-features/admin-features.component';
import { SafePipe } from './safe.pipe';
import { AdminRendezvousComponent } from './admin-rendezvous/admin-rendezvous.component';
import { AdminReviewComponent } from './admin-review/admin-review.component';
import { AjouterAvisComponent } from './ajouter-avis/ajouter-avis.component';
import { AuthComponent } from './auth/auth.component';

import { AngularFireAuth, AngularFireAuthModule } from '@angular/fire/compat/auth';
import { firebaseConfig } from './enviromments'
import { AngularFireModule } from '@angular/fire/compat';
import { ProfilComponent } from './profil/profil.component';
import { StastiqueComponent } from './stastique/stastique.component';
import { StatisticsService } from './services/statistics.service';
import { RegisterComponent } from './register/register.component';
import { MatIconModule } from '@angular/material/icon';
import { ProfilutilisateurComponent } from './profilutilisateur/profilutilisateur.component';

@NgModule({
  declarations: [
    AppComponent,
    ReviewComponent,
    ServiceComponent,
    TeamComponent,
    AdminComponent,
    RendezvousComponent,
    HomeComponent,
    ModalEvtComponent,
    ConfirmDialogComponent,
    FeaturesComponent,
    AdminServiceComponent,
    ServiceDetailComponent,
    AdminFeaturesComponent,
    SafePipe,
  
    AdminRendezvousComponent,
    AdminReviewComponent,
    AjouterAvisComponent,
    AuthComponent,
    ProfilComponent,
    StastiqueComponent,
    RegisterComponent,
    ProfilutilisateurComponent
  ],
  imports: [
    AngularFireModule.initializeApp(firebaseConfig),
    AngularFireAuthModule,
    BrowserModule,
    FormsModule,
    MatPseudoCheckboxModule,
    ReactiveFormsModule,
    MatInputModule,
    MatIconModule,
    AppRoutingModule,
    HttpClientModule,
    MatDialogModule,  
    MatButtonModule, 
    MatFormFieldModule, 
    MatInputModule,  
    FormsModule, BrowserAnimationsModule ,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule, 
  ],
  providers: [
    StatisticsService,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }





