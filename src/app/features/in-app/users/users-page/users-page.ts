import { CommonModule } from '@angular/common';
import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';

import { UserService } from '@api/ms-user/services/user-service';
import { UserDTO } from '@api/ms-user/interfaces';
import { Page } from '@api/common/page.interface';

import { SwalService } from '@shared/services/swal';

import { SearchComponent } from "../../components/search-component/search-component";
import { PaginationComponent } from "../../components/pagination-component/pagination-component";
import { UserCardComponent } from "../../components/user-card-component/user-card-component";

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    SearchComponent,
    PaginationComponent,
    UserCardComponent
  ],
  templateUrl: './users-page.html',
})
export default class UsersPage implements OnInit {

  private readonly swalService = inject(SwalService);
  private readonly userService = inject(UserService);

  public isLoading = signal<boolean>(false);
  public page = signal<number>(0);
  public size = signal<number>(12);

  public username = signal<string>('');
  public users = signal<Page<UserDTO>>({} as Page<UserDTO>);

  public authorsEffect = effect(() => {
    const p = this.page();
    const s = this.size();
    const u = this.username();
    this.loadUsers(p, s, u);
  });

  ngOnInit(): void {
    this.loadUsers(this.page(), this.size(), this.username());
  }

  private loadUsers(page: number, size: number, username?: string): void {
    this.isLoading.set(true);
    this.userService.getUsersList(page, size, username).subscribe({
      next: (res: Page<UserDTO>) => {
        this.users.set(res);
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      },
      complete: () => this.isLoading.set(false)
    });
  }

}
