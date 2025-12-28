import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { BookCategory, BookDetailsDTO, BookDTO, CreateBookDTO, UpdateBookDTO } from '../interfaces';

import { SuccessResponseDTO } from '@api/common/success-response.interface';
import { Page } from '@api/common/page.interface';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class BookService {

  private readonly http = inject(HttpClient);

  private readonly baseUrl = `${environment.back_end_url}/book`;

  public createBook(request: CreateBookDTO): Observable<SuccessResponseDTO> {
    return this.http.post<SuccessResponseDTO>(this.baseUrl, request);
  }

  public updateBook(bookId: number, request: UpdateBookDTO): Observable<SuccessResponseDTO> {
    return this.http.put<SuccessResponseDTO>(`${this.baseUrl}/${bookId}`, request);
  }

  public getBooksList(page: number, size: number, title?: string, categories?: BookCategory[]): Observable<Page<BookDTO>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);
    if (title) params = params.set('title', title);
    if (categories) params = params.set('categories', categories.join(','));
    return this.http.get<Page<BookDetailsDTO>>(this.baseUrl, { params });
  }

  public getBooksByAuthorId(authorId: number, page: number, size: number): Observable<Page<BookDTO>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);
    return this.http.get<Page<BookDTO>>(`${this.baseUrl}/by-author/${authorId}`, { params });
  }

  public getBookById(bookId: number): Observable<BookDetailsDTO> {
    return this.http.get<BookDetailsDTO>(`${this.baseUrl}/${bookId}`);
  }

  public deleteBook(bookId: number): Observable<SuccessResponseDTO> {
    return this.http.delete<SuccessResponseDTO>(`${this.baseUrl}/${bookId}`);
  }

}
