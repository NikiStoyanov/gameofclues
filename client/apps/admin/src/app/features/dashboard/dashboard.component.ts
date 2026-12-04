import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'goc-admin-dashboard',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <h1>Административно табло</h1>
    <div class="kpi-grid">
      <mat-card appearance="outlined">
        <mat-card-header>
          <mat-card-title>Приходи</mat-card-title>
          <mat-card-subtitle>Очаква Фаза 2 &amp; Фаза 5</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content><p>0.00 EUR</p></mat-card-content>
      </mat-card>
      <mat-card appearance="outlined">
        <mat-card-header>
          <mat-card-title>Активни сесии</mat-card-title>
          <mat-card-subtitle>Очаква Фаза 4</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content><p>0</p></mat-card-content>
      </mat-card>
    </div>
  `,
  styles: `
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
      margin-top: 1rem;
    }
  `,
})
export class DashboardComponent {}
