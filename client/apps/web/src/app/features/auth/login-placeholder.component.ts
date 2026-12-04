import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'goc-login-placeholder',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <mat-card appearance="outlined" style="max-width: 420px; margin: 2rem auto;">
      <mat-card-header>
        <mat-card-title>Вход в Game of Clues</mat-card-title>
        <mat-card-subtitle>Автентикацията ще бъде добавена във Фаза 1</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <p>Тук ще бъдат разположени формите за вход и регистрация.</p>
      </mat-card-content>
    </mat-card>
  `,
})
export class LoginPlaceholderComponent {}
