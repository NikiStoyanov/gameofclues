import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { BrandHeaderComponent } from '@gameofclues/shared-ui';

@Component({
  selector: 'goc-admin-root',
  standalone: true,
  imports: [RouterOutlet, MatSidenavModule, MatListModule, MatIconModule, BrandHeaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('Game of Clues — Admin');
  protected readonly sections = [
    { label: 'Табло', icon: 'dashboard' },
    { label: 'Роли и права (RBAC)', icon: 'security' },
    { label: 'Потребители', icon: 'people' },
    { label: 'Работилница за загадки', icon: 'extension' },
    { label: 'Събития и Quest сесии', icon: 'event' },
    { label: 'Финанси и Промокодове', icon: 'payments' },
    { label: 'ЧЗВ и Съобщения', icon: 'forum' },
    { label: 'Вътрешен чат', icon: 'chat' },
  ];
}
