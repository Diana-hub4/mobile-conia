import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Integracion } from './integracion.component';

describe('Integracion', () => {
  let component: Integracion;
  let fixture: ComponentFixture<Integracion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Integracion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Integracion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
