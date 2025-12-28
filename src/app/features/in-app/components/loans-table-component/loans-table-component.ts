import { CommonModule } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';

import { LoanService } from '@api/ms-loan/services/loan-service';
import { LoanDTO, LoanStatus } from '@api/ms-loan/interfaces';

import { SwalService } from '@shared/services/swal';
import { UserStore } from '@shared/services/user-store';

@Component({
  selector: 'app-loans-table-component',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './loans-table-component.html',
})
export class LoansTableComponent {

  private readonly loanService = inject(LoanService);
  private readonly swalService = inject(SwalService);

  public userStore = inject(UserStore);

  public loans = input<LoanDTO[]>();
  public updateLoans = output<void>();

  public translateStatus(status: LoanStatus): string {
    switch (status) {
      case 'ACTIVE':
        return 'Activo';
      case 'RETURNED':
        return 'Retornado';
      case 'OVERDUE':
        return 'Vencido'
      case 'OVERDUE_RETURNED':
        return 'Devolución atrasada';
      default:
        return '';
    }
  }

  public async markLoanAsReturned(loanId: number): Promise<void> {
    const value = await this.swalService.showConfirmationPopup('¿Esta seguro de marcar como completado este prestamo? No se puede deshacer esta acción', 'Si, confirmar');
    if (!value) return;
    this.loanService.markLoanAsReturned(loanId).subscribe({
      next: () => {
        this.swalService.showSuccessToast('Prestamo completado');
        this.updateLoans.emit();
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      }
    })
  }

}
