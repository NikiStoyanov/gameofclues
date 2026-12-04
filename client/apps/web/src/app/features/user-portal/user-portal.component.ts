import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'goc-user-portal',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Потребителски портал (/app)</mat-card-title>
        <mat-card-subtitle>Моите игри, поръчки, лоялни точки и конструктор</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <p>Порталът за регистрирани потребители ще бъде изграден във Фази 1–3.</p>
      </mat-card-content>
    </mat-card>
  `,
})
export class UserPortalComponent {}
