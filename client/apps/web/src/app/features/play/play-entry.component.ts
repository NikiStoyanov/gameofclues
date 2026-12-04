import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'goc-play-entry',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule],
  template: `
    <mat-card appearance="outlined" class="play-card">
      <mat-card-header>
        <mat-card-title>Присъединяване към игра</mat-card-title>
        <mat-card-subtitle>Въведи 6-цифрен код и име за лобито</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <form class="join-form" (ngSubmit)="submitStub()">
          <mat-form-field appearance="outline">
            <mat-label>6-цифрен код</mat-label>
            <input
              matInput
              maxlength="6"
              [(ngModel)]="joinCode"
              name="joinCode"
              placeholder="123456"
            />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Име на участник</mat-label>
            <input
              matInput
              [(ngModel)]="displayName"
              name="displayName"
              placeholder="Отбор Улика"
            />
          </mat-form-field>

          <button mat-flat-button type="submit">Влез в лобито</button>
        </form>
        @if (statusMessage()) {
          <p class="status-note">{{ statusMessage() }}</p>
        }
      </mat-card-content>
    </mat-card>
  `,
  styles: `
    .play-card {
      max-width: 440px;
      margin: 2rem auto;
    }
    .join-form {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin-top: 1rem;
    }
    .status-note {
      margin-top: 1rem;
      opacity: 0.8;
    }
  `,
})
export class PlayEntryComponent {
  protected joinCode = '';
  protected displayName = '';
  protected readonly statusMessage = signal('');

  protected submitStub(): void {
    this.statusMessage.set('Връзката с live лобито ще бъде активирана във Фаза 4.');
  }
}
