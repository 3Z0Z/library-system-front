import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { CreateLoanDTO, LoanDTO, LoanStatus } from '../interfaces';

import { SuccessResponseDTO } from '@api/common/success-response.interface';
import { Page } from '@api/common/page.interface';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class LoanService {

  private readonly http = inject(HttpClient);

  private readonly baseUrl = `${environment.back_end_url}/loan`;

  public createLoan(request: CreateLoanDTO): Observable<SuccessResponseDTO> {
    return this.http.post<SuccessResponseDTO>(this.baseUrl, request);
  }

  public getLoanHistoryByUserAuthenticated(page: number, size: number, status?: LoanStatus): Observable<Page<LoanDTO>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
    if (status) params.set('status', status);
    return this.http.get<Page<LoanDTO>>(this.baseUrl, { params });
  }

  public getAllLoans(page: number, size: number, status?: LoanStatus): Observable<Page<LoanDTO>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);
    if (status) params = params.set('status', status);
    return this.http.get<Page<LoanDTO>>(`${this.baseUrl}/list`, { params });
  }

  public getLoanHistoryByUser(userId: number, page: number, size: number, status?: LoanStatus): Observable<Page<LoanDTO>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);
    if (status) params = params.set('status', status);
    return this.http.get<Page<LoanDTO>>(`${this.baseUrl}/by-user/${userId}`, { params });
  }

  public getLoanHistoryByBookId(bookId: number, page: number, size: number, status?: LoanStatus): Observable<Page<LoanDTO>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);
    if (status) params = params.set('status', status);
    return this.http.get<Page<LoanDTO>>(`${this.baseUrl}/by-book/${bookId}`, { params });
  }

  public markLoanAsReturned(loanId: number): Observable<SuccessResponseDTO> {
    return this.http.patch<SuccessResponseDTO>(`${this.baseUrl}/return/${loanId}`, {});
  }

}
