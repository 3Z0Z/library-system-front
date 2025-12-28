import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { UpdateUserDTO, UserDetailsDTO, UserDTO } from '../interfaces';
import { Page } from '@api/common/page.interface';

import { SuccessResponseDTO } from '@api/common/success-response.interface';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private readonly http = inject(HttpClient);

  public readonly baseUrl = `${environment.back_end_url}/user`;

  public getUserDataAuthenticated(): Observable<UserDetailsDTO> {
    return this.http.get<UserDetailsDTO>(this.baseUrl);
  }

  public getUsersList(page: number, size: number, usernameFilter?: string): Observable<Page<UserDTO>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);
    if (usernameFilter) params = params.set('username', usernameFilter);
    return this.http.get<Page<UserDTO>>(`${this.baseUrl}/search`, { params });
  }

  public getUserById(userId: number): Observable<UserDetailsDTO> {
    return this.http.get<UserDetailsDTO>(`${this.baseUrl}/${userId}`);
  }

  public updateUser(userId: number, userData: UpdateUserDTO): Observable<SuccessResponseDTO> {
    return this.http.put<SuccessResponseDTO>(`${this.baseUrl}/${userId}`, userData);
  }

  public updateAccountBlockStatus(userId: number): Observable<SuccessResponseDTO> {
    return this.http.patch<SuccessResponseDTO>(`${this.baseUrl}/block-status/${userId}`, {});
  }

  public deleteUser(): Observable<SuccessResponseDTO> {
    return this.http.delete<SuccessResponseDTO>(this.baseUrl);
  }

}
