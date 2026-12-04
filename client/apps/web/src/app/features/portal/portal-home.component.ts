import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { GameCategory } from '../../core/models/game.models';

@Component({
  selector: 'goc-portal-home',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatCardModule, MatIconModule],
  template: `
    <section class="hero">
      <h1>Игра на Улики — Градски куестове, загадки и маршрути</h1>
      <p>Избери как искаш да играеш или се включи директно с 6-цифрен код.</p>

      <div class="split-cta">
        <mat-card appearance="outlined">
          <mat-card-header>
            <mat-icon mat-card-avatar>qr_code_2</mat-icon>
            <mat-card-title>Имаш код за игра?</mat-card-title>
            <mat-card-subtitle>Влез в лоби без регистрация</mat-card-subtitle>
          </mat-card-header>
          <mat-card-actions>
            <a mat-flat-button routerLink="/play">Към /play</a>
          </mat-card-actions>
        </mat-card>

        <mat-card appearance="outlined">
          <mat-card-header>
            <mat-icon mat-card-avatar>storefront</mat-icon>
            <mat-card-title>Нямаш код?</mat-card-title>
            <mat-card-subtitle>Разгледай нашите формати и сценарии</mat-card-subtitle>
          </mat-card-header>
          <mat-card-actions>
            <a mat-stroked-button routerLink="/app">Отвори портала</a>
          </mat-card-actions>
        </mat-card>
      </div>
    </section>

    <section class="categories">
      <h2>Какво ти предлагаме</h2>
      <div class="category-grid">
        @for (item of categories; track item.key) {
          <mat-card appearance="outlined">
            <mat-card-header>
              <mat-icon mat-card-avatar>{{ item.icon }}</mat-icon>
              <mat-card-title>{{ item.title }}</mat-card-title>
              <mat-card-subtitle>{{ item.key }}</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>{{ item.description }}</p>
            </mat-card-content>
          </mat-card>
        }
      </div>
    </section>
  `,
  styles: `
    .hero {
      margin-bottom: 2.5rem;
    }
    .split-cta,
    .category-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1rem;
      margin-top: 1.25rem;
    }
  `,
})
export class PortalHomeComponent {
  protected readonly categories = [
    {
      key: GameCategory.SELF_PACED,
      title: 'Self-paced игри',
      icon: 'timer',
      description: 'Самостоятелно решавани сценарии в удобно за теб време.',
    },
    {
      key: GameCategory.QUEST,
      title: 'Quest (с водещ)',
      icon: 'groups',
      description: 'Състезателни отборни игри на живо под ръководството на водещ.',
    },
    {
      key: GameCategory.TOUR_GUIDE,
      title: 'Tour Guide',
      icon: 'map',
      description: 'Несъстезателни маршрути за разходка, история и забележителности.',
    },
  ];
}
