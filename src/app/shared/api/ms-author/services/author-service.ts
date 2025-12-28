import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { AuthorDTO, CreateAuthorDTO } from '../interfaces';

import { SuccessResponseDTO } from '@api/common/success-response.interface';
import { Page } from '@api/common/page.interface';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthorService {

  private readonly http = inject(HttpClient);

  private readonly baseUrl = `${environment.back_end_url}/author`;

  public createAuthor(request: CreateAuthorDTO): Observable<SuccessResponseDTO> {
    return this.http.post<SuccessResponseDTO>(this.baseUrl, request);
  }

  public updateAuthor(authorId: number, request: CreateAuthorDTO): Observable<SuccessResponseDTO> {
    return this.http.put<SuccessResponseDTO>(`${this.baseUrl}/${authorId}`, request);
  }

  public getAuthors(page: number, size: number, authorName?: string): Observable<Page<AuthorDTO>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);
    if (authorName) params = params.set('name', authorName);
    return this.http.get<Page<AuthorDTO>>(this.baseUrl, { params });
  }

  public getAuthorById(authorId: number): Observable<AuthorDTO> {
    return this.http.get<AuthorDTO>(`${this.baseUrl}/${authorId}`);
  }

  public deleteAuthorById(authorId: number): Observable<SuccessResponseDTO> {
    return this.http.delete<SuccessResponseDTO>(`${this.baseUrl}/${authorId}`);
  }

}
