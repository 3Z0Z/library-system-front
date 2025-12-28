import { CommonModule } from '@angular/common';
import { Component, effect, inject, OnInit, signal } from '@angular/core';

import { LoanService } from '@api/ms-loan/services/loan-service';
import { LoanDTO } from '@api/ms-loan/interfaces';
import { Page } from '@api/common/page.interface';

import { SwalService } from '@shared/services/swal';
import { HttpErrorResponse } from '@angular/common/http';
import { LoansTableComponent } from "../components/loans-table-component/loans-table-component";
import { PaginationComponent } from "../components/pagination-component/pagination-component";

@Component({
  selector: 'app-loans-page',
  standalone: true,
  imports: [
    CommonModule,
    LoansTableComponent,
    PaginationComponent
  ],
  templateUrl: './loans-page.html',
})
export default class LoansPage implements OnInit {

  private readonly loanService = inject(LoanService);
  private readonly swalService = inject(SwalService);

  public authorsEffect = effect(() => {
    const p = this.page();
    const s = this.size();
    this.loadLoans(p, s);
  });

  public isLoading = signal<boolean>(false);
  public page = signal<number>(0);
  public size = signal<number>(12);

  public loans = signal<Page<LoanDTO>>({} as Page<LoanDTO>);

  ngOnInit(): void {
    this.loadLoans(this.page(), this.size());
  }

  public loadLoans(page: number, size: number): void {
    this.isLoading.set(true);
    this.loanService.getAllLoans(page, size).subscribe({
      next: (res: Page<LoanDTO>) => {
        this.loans.set(res);
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading.set(false);
        this.swalService.showSuccessToast(error.error.error);
      }
    });
  }

}
