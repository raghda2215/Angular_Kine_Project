import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EvtService } from 'src/service/evt.service';
import { team } from 'src/models/team';
import { ModalEvtComponent } from '../modal-evt/modal-evt.component';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/service/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  teams: team[] = [];

  profileForm: FormGroup;
  currentUser: any = null; 








  constructor(
    private evtService: EvtService,
    private dialog: MatDialog,
    private fb: FormBuilder, private authService: AuthService, private router: Router
  ) {
    this.profileForm = this.fb.group({
      displayName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      photoURL: [''],
      password: [''] 
    });
  }

  ngOnInit(): void {
    this.fetchTeams();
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

  fetchTeams(): void {
    this.evtService.getAllTeams().subscribe({
      next: (data) => {
        this.teams = data;
      },
      error: (error) => {
        console.error('Error fetching teams:', error);
      }
    });
  }

  openEdit(team: team): void {
    const dialogRef = this.dialog.open(ModalEvtComponent, {
      width: '800px',
      data: { ...team }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.evtService.updateTeam(result).subscribe({
          next: () => {
            this.fetchTeams();
          },
          error: (error) => {
            console.error('Error updating team member:', error);
          }
        });
      }
    });
  }

  deleteTeam(id: string, nom: string): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Confirmation de suppression',
        message: `Êtes-vous sûr de vouloir supprimer le membre "${nom}" ?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.evtService.deleteTeam(id).subscribe({
          next: () => {
            this.fetchTeams();
          },
          error: (error) => {
            console.error('Error deleting team member:', error);
          }
        });
      }
    });
  }

  openAdd(): void {
    const dialogRef = this.dialog.open(ModalEvtComponent, {
      width: '800px',
      data: null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.evtService.addTeam(result).subscribe({
          next: () => {
            this.fetchTeams();
          },
          error: (error) => {
            console.error('Error adding team member:', error);
          }
        });
      }
    });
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





