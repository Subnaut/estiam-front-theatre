import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  email: string;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class Auth {
  private _user = signal<User | null>(null);

  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {
    // TODO: remplacer par un vrai appel API
    if (email && password) {
      this._user.set({ email, name: email.split('@')[0] });
      this.router.navigate(['/']);
      return true;
    }
    return false;
  }

  logout(): void {
    this._user.set(null);
    this.router.navigate(['/']);
  }
}
