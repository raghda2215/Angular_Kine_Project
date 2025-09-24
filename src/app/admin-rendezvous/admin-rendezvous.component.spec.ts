import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminRendezvousComponent } from './admin-rendezvous.component';

describe('AdminRendezvousComponent', () => {
  let component: AdminRendezvousComponent;
  let fixture: ComponentFixture<AdminRendezvousComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminRendezvousComponent]
    });
    fixture = TestBed.createComponent(AdminRendezvousComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
