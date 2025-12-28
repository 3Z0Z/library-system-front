import { CommonModule } from '@angular/common';
import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Title } from '@angular/platform-browser';

import { AuthorService } from '@api/ms-author/services/author-service';
import { AuthorDTO, CreateAuthorDTO } from '@api/ms-author/interfaces';
import { BookService } from '@api/ms-book/services/book-service';
import { BookDetailsDTO, BookDTO, CreateBookDTO } from '@api/ms-book/interfaces';
import { Page } from '@api/common/page.interface';

import { UserStore } from '@shared/services/user-store';
import { SwalService } from '@shared/services/swal';

import { BookComponent } from "../../components/book-card-component/book-card-component";
import { PaginationComponent } from "../../components/pagination-component/pagination-component";
import { AsideFormComponent } from "../../components/aside-form-component/aside-form-component";
import { BookFormComponent } from "../../components/book-form-component/book-form-component";
import { AuthorFormComponent } from "../../components/author-form-component/author-form-component";

@Component({
  selector: 'app-author-id-page',
  standalone: true,
  imports: [
    CommonModule,
    BookComponent,
    RouterLink,
    PaginationComponent,
    AsideFormComponent,
    BookFormComponent,
    AuthorFormComponent
  ],
  templateUrl: './author-id-page.html',
})
export default class AuthorIdPage implements OnInit {

  private readonly title = inject(Title);
  private readonly router = inject(Router);
  private readonly activeRoute = inject(ActivatedRoute);
  private readonly authorService = inject(AuthorService);
  private readonly bookService = inject(BookService);
  private readonly swalService = inject(SwalService);
  public readonly userStore = inject(UserStore);

  private readonly authorId = this.activeRoute.snapshot.paramMap.get('id');

  public isLoading = signal<boolean>(false);
  public openEditAuthor = signal<boolean>(false);
  public openCreateBook = signal<boolean>(false);

  public authorData = signal<AuthorDTO|undefined>(undefined);
  public authorBooks = signal<Page<BookDTO>|undefined>(undefined);
  public page = signal<number>(0);
  public size = signal<number>(12);

  public booksEffect = effect(() => {
    const p = this.page();
    const s = this.size();
    this.loadAuthorBooks(p, s);
  });

  ngOnInit(): void {
    this.loadAuthorData();
  }

  private loadAuthorData(): void {
    this.authorService.getAuthorById(Number(this.authorId)).subscribe({
      next: (res: AuthorDTO) => {
        this.authorData.set(res);
        this.loadAuthorBooks(this.page(), this.size());
        this.title.setTitle(res.author_name);
      },
      error: () => {
        this.router.navigate(['/home']);
      }
    });
  }

  private loadAuthorBooks(page: number, size: number): void {
    this.isLoading.set(true);
    this.bookService.getBooksByAuthorId(Number(this.authorId), page, size).subscribe({
      next: (res: Page<BookDTO>) => {
        this.authorBooks.set(res);
      },
      error: () => {
        this.swalService.showErrorToast('Error al obtener los libros relacionados');
      },
      complete: () => {
        this.isLoading.set(false);
      }
    });
  }

  public createBook(bookData: BookDetailsDTO): void {
    const request: CreateBookDTO = {
      title: bookData.title,
      description: bookData.description,
      author_id: Number(this.authorId),
      editorial: bookData.editorial,
      categories: bookData.categories,
      quantity: bookData.quantity
    };
    this.bookService.createBook(request).subscribe({
      next: () => {
        this.swalService.showSuccessToast('Libro creado y asociado al autor');
        this.loadAuthorBooks(this.page(), this.size());
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      },
      complete: () => this.openCreateBook.set(false)
    });
  }

  public updateAuthor(authorData: AuthorDTO): void {
    const request: CreateAuthorDTO = {
      author_name: authorData.author_name,
      biography: authorData.biography
    };
    this.authorService.updateAuthor(Number(this.authorId), request).subscribe({
      next: () => {
        this.swalService.showSuccessToast('Autor actualizado');
        this.loadAuthorData();
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      },
      complete: () => this.openEditAuthor.set(false)
    });
  }

  public async deleteAuthor(): Promise<void> {
    const result = await this.swalService.showConfirmationPopup(
      '¿Esta seguro de eliminar al autor? Todos los libros asociados tambien se eliminaran, esta accion no se puede dehacer', 
      'Si, eliminar'
    );
    if (!result) return;
    this.authorService.deleteAuthorById(Number(this.authorId)).subscribe({
      next: () => {
        this.swalService.showSuccessToast('Autor eliminado');
        this.router.navigate(['/home/authors']);
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      }
    });
  }

}
