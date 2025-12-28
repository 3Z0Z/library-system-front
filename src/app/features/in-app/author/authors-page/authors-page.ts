import { CommonModule } from '@angular/common';
import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

import { AuthorService } from '@api/ms-author/services/author-service';
import { AuthorDTO, CreateAuthorDTO } from '@api/ms-author/interfaces';

import { Page } from '@api/common/page.interface';
import { UserStore } from '@shared/services/user-store';
import { SwalService } from '@shared/services/swal';

import { SearchComponent } from '../../components/search-component/search-component';
import { PaginationComponent } from '../../components/pagination-component/pagination-component';
import { AuthorCardComponent } from "../../components/author-card-component/author-card-component";
import { AsideFormComponent } from "../../components/aside-form-component/aside-form-component";
import { AuthorFormComponent } from "../../components/author-form-component/author-form-component";

@Component({
  selector: 'app-authors-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    SearchComponent,
    PaginationComponent,
    AuthorCardComponent,
    AsideFormComponent,
    AuthorFormComponent
  ],
  templateUrl: './authors-page.html',
})
export default class AuthorsPage implements OnInit {

  private readonly swalService = inject(SwalService);
  private readonly authorService = inject(AuthorService);
  public readonly userStore = inject(UserStore);

  public isLoading = signal<boolean>(false);
  public openAsideForm = signal<boolean>(false);

  public page = signal<number>(0);
  public size = signal<number>(12);
  public authorName = signal<string>('');
  public authors = signal<Page<AuthorDTO>|undefined>(undefined);

  public authorsEffect = effect(() => {
    const p = this.page();
    const s = this.size();
    const author = this.authorName();
    this.loadAuthors(p, s, author);
  });

  ngOnInit(): void {
    this.loadAuthors(this.page(), this.size(), this.authorName());
  }

  private loadAuthors(page: number, size: number, authorName?: string): void {
    this.isLoading.set(true)
    this.authorService.getAuthors(page, size, authorName).subscribe({
      next: (res: Page<AuthorDTO>) => {
        this.authors.set(res);
        this.isLoading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading.set(false);
        this.swalService.showErrorToast(error.error.error);
      }
    });
  }

  public createAuthor(authorData: AuthorDTO): void {
    const request: CreateAuthorDTO = {
      author_name: authorData.author_name,
      biography: authorData.biography
    }
    this.authorService.createAuthor(request).subscribe({
      next: () => {
        this.loadAuthors(this.page(), this.size(), this.authorName());
        this.swalService.showSuccessToast('Autor creado');
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 409) {
          this.swalService.showErrorToast('Nombre del autor ya registrado');
        } else {
          this.swalService.showErrorToast(error.error.error);
        }
      },
      complete: () => this.openAsideForm.set(false)
    })
  }

}
