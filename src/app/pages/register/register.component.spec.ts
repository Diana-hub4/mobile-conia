import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register.component';
import { By } from '@angular/platform-browser';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent] // standalone → se importa directamente
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the title "CONIA"', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.header h1')?.textContent).toContain('CONIA');
  });

  it('should toggle password visibility', () => {
    const input = fixture.debugElement.query(By.css('input[placeholder="Contraseña"]')).nativeElement;
    const toggleBtn = fixture.debugElement.query(By.css('.toggle-btn')).nativeElement;

    expect(input.type).toBe('password');

    toggleBtn.click();
    fixture.detectChanges();

    expect(input.type).toBe('text');
  });

  it('should have a "Registrarse" button', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('.btn') as HTMLButtonElement;
    expect(button.textContent?.trim()).toBe('Registrarse');
  });
});
