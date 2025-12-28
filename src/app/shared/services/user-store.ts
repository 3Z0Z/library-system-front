import { computed, Injectable, signal } from '@angular/core';
import { UserDetailsDTO, UserRole } from '@api/ms-user/interfaces';

import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class UserStore {

  private readonly _user = signal<UserDetailsDTO | null>(null);
  private readonly _token = signal<string | null>(null);

  public readonly user = this._user.asReadonly();
  public readonly token = this._token.asReadonly();

  public readonly isLoggedIn = computed(() => !!this._token());
  public readonly isAdmin = computed(() => this._user()?.role === UserRole.ADMIN);
  public readonly sessionExpiration = computed(() => {
    if (!this._token()) {
      return null;
    }
    const decoded: { exp: number } = jwtDecode(this._token()!);
    return new Date(decoded.exp * 1000);
  });

  constructor() {
    const token = sessionStorage.getItem('token');
    if (token) this._token.set(token);
  }

  public setUser(user: UserDetailsDTO | null): void {
    this._user.set(user);
  }

  public setToken(token: string | null): void {
    this._token.set(token);
    sessionStorage.setItem('token', token ?? '');
  }

  public logout(): void {
    this._user.set(null);
    this._token.set(null);
    sessionStorage.removeItem('token');
  }

}
