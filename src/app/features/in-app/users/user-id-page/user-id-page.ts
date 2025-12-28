import { CommonModule } from '@angular/common';
import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { UserService } from '@api/ms-user/services/user-service';
import { UpdateUserDTO, UserDetailsDTO } from '@api/ms-user/interfaces';
import { LoanService } from '@api/ms-loan/services/loan-service';
import { CreateLoanDTO, LoanDTO } from '@api/ms-loan/interfaces';
import { BookService } from '@api/ms-book/services/book-service';
import { BookDTO } from '@api/ms-book/interfaces';
import { Page } from '@api/common/page.interface';

import { AsideFormComponent } from "../../components/aside-form-component/aside-form-component";
import { LoansTableComponent } from '../../components/loans-table-component/loans-table-component';
import { UserFormComponent } from "../../components/user-form-component/user-form-component";
import { SearchComponent } from "../../components/search-component/search-component";

import { SwalService } from '@shared/services/swal';

@Component({
  selector: 'app-user-id-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    LoansTableComponent,
    AsideFormComponent,
    UserFormComponent,
    SearchComponent
  ],
  templateUrl: './user-id-page.html',
})
export default class UserIdPage implements OnInit {

  private readonly title = inject(Title);
  private readonly activeRoute = inject(ActivatedRoute);
  private readonly userService = inject(UserService);
  private readonly loanService = inject(LoanService);
  private readonly bookService = inject(BookService);
  private readonly swalService = inject(SwalService);

  public isLoading = signal<boolean>(false);
  public openEditUser = signal<boolean>(false);
  public openCreateLoan = signal<boolean>(false);
  public bookTitle = signal<string>('');
  public page = signal<number>(0);
  public size = signal<number>(12);

  public userData = signal<UserDetailsDTO>({} as UserDetailsDTO);
  public loansData = signal<Page<LoanDTO>>({} as Page<LoanDTO>);
  public books = signal<Page<BookDTO>|undefined>(undefined);

  private readonly userId = Number(this.activeRoute.snapshot.paramMap.get('id'));

  public loansEffect = effect(() => {
    const p = this.page();
    const s = this.size();
    this.loadUserLoans(p, s);
  });

  public booksEffect = effect(() => {
    const title = this.bookTitle();
    if (title == '') return;
    this.loadBooks(title);
  });

  ngOnInit(): void {
    this.loadUserData();
    this.loadUserLoans(this.page(), this.size());
  }

  private loadUserData(): void {
    this.isLoading.set(true);
    this.userService.getUserById(this.userId).subscribe({
      next: (res: UserDetailsDTO) => {
        this.userData.set(res);
        this.title.setTitle(res.username);
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      },
      complete: () => this.isLoading.set(false)
    });
  }

  public loadUserLoans(page: number, size: number): void {
    this.isLoading.set(true);
    this.loanService.getLoanHistoryByUser(this.userId, page, size).subscribe({
      next: (res: Page<LoanDTO>) => {
        this.loansData.set(res);
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      },
      complete: () => this.isLoading.set(false)
    });
  }

  public loadBooks(title: string): void {
    this.bookService.getBooksList(0, 9, title).subscribe({
      next: (res: Page<BookDTO>) => {
        this.books.set(res);
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      }
    });
  }

  public async createLoan(bookId: number): Promise<void> {
    const value = await this.swalService.showConfirmationPopup('¿Esta seguro de asociar este prestamo a este usuario?', 'Si, prestar');
    if (!value) return;
    this.isLoading.set(true);
    const request: CreateLoanDTO = { user_id: this.userId, book_id: bookId };
    this.loanService.createLoan(request).subscribe({
      next: () => {
        this.loadUserLoans(this.page(), this.size());
        this.swalService.showSuccessToast('Prestamo creado');
        this.openCreateLoan.set(false);
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
        this.isLoading.set(false);
      }
    });
  }

  public updateUser(user: UpdateUserDTO): void {
    this.userService.updateUser(this.userId, user).subscribe({
      next: () => {
        this.loadUserData();
        this.swalService.showSuccessToast('Datos de usuario actualizados');
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      },
      complete: () => this.openEditUser.set(false)
    });
  }

  public async changeAccountStatus(): Promise<void> {
    const value = await this.swalService.showConfirmationPopup(
      `¿Esta seguro de ${this.userData().is_active ? 'bloquear' : 'activar'} la cuenta? 
      El usuario no podra acceder a su cuenta mientras esta permanezca bloqueada`, 
      `Si, ${this.userData().is_active ? 'bloquear' : 'activar'}`
    );
    if (!value) return;
    this.userService.updateAccountBlockStatus(this.userId).subscribe({
      next: () => {
        this.swalService.showSuccessToast(`Cuenta ${this.userData().is_active ? 'bloqueada' : 'activada'}`);
        this.loadUserData();
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      }
    });
  }

}
