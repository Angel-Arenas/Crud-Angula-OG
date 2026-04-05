import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsuarioPapeleraComponent } from './usuario-papelera.component';

describe('UsuarioPapeleraComponent', () => {
  let component: UsuarioPapeleraComponent;
  let fixture: ComponentFixture<UsuarioPapeleraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UsuarioPapeleraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsuarioPapeleraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
