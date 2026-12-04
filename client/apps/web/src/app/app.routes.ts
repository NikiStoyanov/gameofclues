import { Routes } from '@angular/router';
import { authGuard } from '@gameofclues/shared-auth';
import { PortalHomeComponent } from './features/portal/portal-home.component';
import { PlayEntryComponent } from './features/play/play-entry.component';
import { UserPortalComponent } from './features/user-portal/user-portal.component';
import { LoginPlaceholderComponent } from './features/auth/login-placeholder.component';

export const routes: Routes = [
  { path: '', component: PortalHomeComponent },
  { path: 'play', component: PlayEntryComponent },
  { path: 'app', component: UserPortalComponent, canActivate: [authGuard] },
  { path: 'login', component: LoginPlaceholderComponent },
  { path: '**', redirectTo: '' },
];
