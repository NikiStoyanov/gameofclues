import { Component, input } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'goc-brand-header',
  standalone: true,
  imports: [MatToolbarModule, MatIconModule],
  template: `
    <mat-toolbar color="primary" class="brand-toolbar">
      <mat-icon aria-hidden="true">explore</mat-icon>
      <span class="brand-title">{{ title() }}</span>
      <span class="brand-spacer"></span>
      <ng-content />
    </mat-toolbar>
  `,
  styles: `
    .brand-toolbar {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .brand-title {
      font-weight: 600;
      letter-spacing: 0.01em;
    }
    .brand-spacer {
      flex: 1 1 auto;
    }
  `,
})
export class BrandHeaderComponent {
  readonly title = input<string>('Game of Clues');
}
