import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { BrandHeaderComponent } from '@gameofclues/shared-ui';

@Component({
  selector: 'goc-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, MatButtonModule, BrandHeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('Game of Clues');
}
