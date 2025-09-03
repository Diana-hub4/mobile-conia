import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true, // 👈 faltaba esto
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'] // 👈 debe ser styleUrls (plural)
})
export class App {
  protected readonly title = signal('mobile-conia');
}
