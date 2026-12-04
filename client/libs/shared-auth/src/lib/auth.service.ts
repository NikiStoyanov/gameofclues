import { Injectable, computed, signal } from '@angular/core';
import type { AuthUser } from './auth.models';

const ACCESS_TOKEN_KEY = 'goc_access_token';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly userSignal = signal<AuthUser | null>(null);
  private readonly tokenSignal = signal<string | null>(readStoredToken());

  readonly currentUser = this.userSignal.asReadonly();
  readonly accessToken = this.tokenSignal.asReadonly();
  readonly isAuthenticated = computed(
    () => this.tokenSignal() !== null && this.userSignal() !== null,
  );

  setSession(token: string, user: AuthUser): void {
    writeStoredToken(token);
    this.tokenSignal.set(token);
    this.userSignal.set(user);
  }

  clearSession(): void {
    removeStoredToken();
    this.tokenSignal.set(null);
    this.userSignal.set(null);
  }

  hasPermission(permission: string): boolean {
    const user = this.userSignal();
    if (!user) {
      return false;
    }
    return user.permissions.includes(permission) || user.permissions.includes('*');
  }

  hasAnyRole(roles: readonly string[]): boolean {
    const user = this.userSignal();
    if (!user) {
      return false;
    }
    return roles.some((role) => user.roles.includes(role));
  }
}

function readStoredToken(): string | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(ACCESS_TOKEN_KEY) : null;
  } catch {
    return null;
  }
}

function writeStoredToken(token: string): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(ACCESS_TOKEN_KEY, token);
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

function removeStoredToken(): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}
