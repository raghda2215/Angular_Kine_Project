import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ServiceComponent } from './service/service.component';
import { TeamComponent } from './team/team.component';
import { AdminComponent } from './admin/admin.component';
import { RendezvousComponent } from './rendezvous/rendezvous.component';
import { ReviewComponent } from './review/review.component';      
import { HomeComponent } from './home/home.component';
import { FeaturesComponent } from './features/features.component';
import { AdminServiceComponent } from './admin-service/admin-service.component';
import { ServiceDetailComponent } from './service-detail/service-detail.component';
import { AdminFeaturesComponent } from './admin-features/admin-features.component';
import { AdminRendezvousComponent } from './admin-rendezvous/admin-rendezvous.component';
import { AdminReviewComponent } from './admin-review/admin-review.component';
import { AjouterAvisComponent } from './ajouter-avis/ajouter-avis.component';
import { AuthComponent } from './auth/auth.component';
import { ProfilComponent } from './profil/profil.component';
import { StastiqueComponent } from './stastique/stastique.component';
import { RegisterComponent } from './register/register.component';
import { AdminGuard } from './guards/admin.guard';
import { AuthGuard } from './guards/auth.guard';
import { ProfilutilisateurComponent } from './profilutilisateur/profilutilisateur.component';

const routes: Routes = [
  { path: 'login', component: AuthComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'rendezvous', component: RendezvousComponent, canActivate: [AuthGuard] },

  { path: '', redirectTo: '/home', pathMatch: 'full' }, 
  {
    path:'team_admin',
    component: AdminComponent,
    canActivate: [AdminGuard]
  },
  {
    path:'service_admin',
    component: AdminServiceComponent,
    canActivate: [AdminGuard]
  },
  {
    path:'feature_admin',
    component: AdminFeaturesComponent,
    canActivate: [AdminGuard]
  },
  {
    path:'rendezvous_admin',
    component: AdminRendezvousComponent,
    canActivate: [AdminGuard]
  },
  {
    path:'review_admin',
    component: AdminReviewComponent,
    canActivate: [AdminGuard]
  },
  {path:'service',pathMatch:'full',component:ServiceComponent},
  {path:'home',pathMatch:'full',component:HomeComponent},
  {path:'team',pathMatch:'full',component:TeamComponent},
  {path:'feature',pathMatch:'full',component:FeaturesComponent},
  {path:'review',pathMatch:'full',component:ReviewComponent},
  {path: 'service/:id', component: ServiceDetailComponent }, 
  {path: 'ajouter_avis', component: AjouterAvisComponent, canActivate: [AuthGuard]  }, 
  {path: 'profil', component: ProfilComponent  ,  canActivate: [AdminGuard]}, 
  {path: 'profil_utilisateur', component: ProfilutilisateurComponent,  canActivate: [AuthGuard] },

  {path: 'admin', component: StastiqueComponent ,  canActivate: [AdminGuard]}, 
  { path: '**', redirectTo: '/home' },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }



