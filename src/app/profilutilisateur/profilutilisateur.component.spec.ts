import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfilutilisateurComponent } from './profilutilisateur.component';

describe('ProfilutilisateurComponent', () => {
  let component: ProfilutilisateurComponent;
  let fixture: ComponentFixture<ProfilutilisateurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProfilutilisateurComponent]
    });
    fixture = TestBed.createComponent(ProfilutilisateurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
