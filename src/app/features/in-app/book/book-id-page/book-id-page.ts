import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookDetailsDTO, UpdateBookDTO } from '@api/ms-book/interfaces';

import { BookService } from '@api/ms-book/services/book-service';

import { SwalService } from '@shared/services/swal';
import { UserStore } from '@shared/services/user-store';
import { Title } from '@angular/platform-browser';

import { AsideFormComponent } from "../../components/aside-form-component/aside-form-component";
import { BookFormComponent } from "../../components/book-form-component/book-form-component";

@Component({
  selector: 'app-book-id-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AsideFormComponent,
    BookFormComponent
  ],
  templateUrl: './book-id-page.html',
})
export default class BookIdPage implements OnInit {

  private readonly title = inject(Title);
  private readonly router = inject(Router);
  private readonly activeRoute = inject(ActivatedRoute);
  private readonly bookService = inject(BookService);
  private readonly swalService = inject(SwalService);

  private readonly bookId = this.activeRoute.snapshot.paramMap.get('id');

  public readonly userStore = inject(UserStore);

  public isLoading = signal<boolean>(true);
  public book = signal<BookDetailsDTO|undefined>(undefined);
  public openEditForm = signal<boolean>(false);

  ngOnInit(): void {
    this.loadBookData();
  }
  
  private loadBookData(): void {
    this.bookService.getBookById(Number(this.bookId)).subscribe({
      next: (res:BookDetailsDTO) => {
        this.isLoading.set(false);
        this.book.set(res);
        this.title.setTitle(res.title);
      },
      error: () => {
        this.router.navigate(['/home']);
      }
    });
  }

  public updateBook(bookDetails: BookDetailsDTO): void {
    const request: UpdateBookDTO = {
      title: bookDetails.title,
      description: bookDetails.description,
      editorial: bookDetails.editorial,
      categories: bookDetails.categories,
      quantity: bookDetails.quantity,
      active: bookDetails.is_active
    };
    this.bookService.updateBook(Number(this.bookId), request).subscribe({
      next: () => {
        this.swalService.showSuccessToast('Libro actualizado correctamente');
        this.loadBookData();
        this.openEditForm.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      }
    });
  }

  public async deleteBook(): Promise<void> {
    const value = await this.swalService.showConfirmationPopup('¿Estás seguro de eliminar este libro?', 'Si, eliminar');
    if (!value) return;
    this.bookService.deleteBook(Number(this.bookId)).subscribe({
      next: () => {
        this.swalService.showSuccessToast('Libro eliminado correctamente');
        this.router.navigate(['/home']);
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      }
    });
  }

}
