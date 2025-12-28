import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { BookService } from '@api/ms-book/services/book-service';
import { BookCategory, BookDTO } from '@api/ms-book/interfaces';

import { Page } from '@api/common/page.interface';
import { SwalService } from '@shared/services/swal';
import { SearchComponent } from "../../components/search-component/search-component";
import { BookComponent } from '../../components/book-card-component/book-card-component';
import { PaginationComponent } from "../../components/pagination-component/pagination-component";

@Component({
  selector: 'app-books-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    SearchComponent,
    BookComponent,
    PaginationComponent
  ],
  templateUrl: './search-books-page.html',
})
export default class BooksPage implements OnInit {

  private readonly swalService = inject(SwalService);
  private readonly bookService = inject(BookService);

  public isLoading = signal<boolean>(true);
  public categories: BookCategory[] = Object.values(BookCategory);

  public page = signal<number>(0);
  public size = signal<number>(12);
  public bookTitle = signal<string>('');
  public books = signal<Page<BookDTO>|undefined>(undefined);
  public selectedCategories = signal<BookCategory[]>([]);

  public booksEffect = effect(() => {
    const p = this.page();
    const s = this.size();
    const title = this.bookTitle();
    const categories = this.selectedCategories();
    this.loadBooks(p, s, title, categories);
  });

  ngOnInit(): void {
    this.loadBooks(this.page(), this.size());
  }

  public onCategoryToggle(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    const value = checkbox.value;
    if (checkbox.checked) {
      this.selectedCategories.update(arr => [...arr, value] as BookCategory[]);
    } else {
      this.selectedCategories.update(arr => arr.filter(v => v !== value));
    }
  }

  private loadBooks(page: number, size: number, bookTitle?: string, categories?: BookCategory[]): void {
    this.isLoading.set(true)
    this.bookService.getBooksList(page, size, bookTitle, categories).subscribe({
      next: (res: Page<BookDTO>) => {
        this.books.set(res);
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading.set(false);
        this.swalService.showErrorToast(error.error.error);
      }
    });
  }

}
