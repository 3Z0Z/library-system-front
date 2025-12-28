import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { JwtToken, LoginDTO, RegisterDTO } from '../interfaces';

import { SuccessResponseDTO } from '@api/common/success-response.interface';
import { UserStore } from '@shared/services/user-store';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {

  private readonly http = inject(HttpClient);

  private readonly baseUrl = `${environment.back_end_url}/authentication`;

  private readonly userStorage = inject(UserStore);

  public register(request: RegisterDTO): Observable<SuccessResponseDTO> {
    return this.http.post<SuccessResponseDTO>(`${this.baseUrl}/register`, request);
  }

  public login(request: LoginDTO): Observable<JwtToken> {
    return this.http.post<JwtToken>(`${this.baseUrl}/login`, request, { withCredentials: true })
      .pipe(
        tap((value) => this.userStorage.setToken(value.token))
      );
  }

  public refreshToken(): Observable<JwtToken> {
    return this.http.put<JwtToken>(`${this.baseUrl}/refresh-token`, {}, { withCredentials: true })
      .pipe(
        tap((value) => this.userStorage.setToken(value.token))
      );
  }

  public logout(): Observable<void> {
    const headers = new HttpHeaders().append('Authorization', `Bearer ${this.userStorage.token()}`);
    return this.http.post<void>(`${this.baseUrl}/logout`, {}, { headers, withCredentials: true })
      .pipe(
        tap(() => this.userStorage.logout())
      );
  }

}
