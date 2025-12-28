import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { AuthenticationService } from '@api/ms-authorization/services/authentication-service';
import { UserService } from '@api/ms-user/services/user-service';
import { UserDetailsDTO } from '@api/ms-user/interfaces';

import { UserStore } from '@shared/services/user-store';
import { FooterComponent } from "@shared/components/footer-component/footer-component";
import { NavbarComponent } from "@shared/components/navbar-component/navbar-component";

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    FooterComponent,
    NavbarComponent
  ],
  templateUrl: './layout.html',
})
export default class Layout implements OnInit, OnDestroy {

  private readonly _router = inject(Router);
  private readonly _userStore = inject(UserStore);
  private readonly _userService = inject(UserService);
  private readonly _authenticationService = inject(AuthenticationService);

  private _refreshTokenSubscription!: ReturnType<typeof setTimeout> | undefined;

  ngOnInit(): void {
    this.refreshToken();
    this.loadUserData();
  }

  ngOnDestroy(): void {
    if (this._refreshTokenSubscription) {
      clearTimeout(this._refreshTokenSubscription);
    }
  }

  private loadUserData(): void {
    this._userService.getUserDataAuthenticated().subscribe({
      next: (res: UserDetailsDTO) => {
        this._userStore.setUser(res);
      },
      error: (error: HttpErrorResponse) => {
        console.error(error.error.error);
      }
    })
  }

  private refreshToken(): void {
    const expiration = +this._userStore.sessionExpiration()!;
    const now = Date.now();
    const msUntilExpiration = expiration - now;
    const msUntilRefresh = msUntilExpiration - 60_000; // Refresh 1 minute before expiration
    const delay = Math.max(msUntilRefresh, 0);
    this._refreshTokenSubscription = setTimeout(() => {
      this._authenticationService.refreshToken().subscribe({
        next: () => {
          this.refreshToken();
        },
        error: (error: HttpErrorResponse) => {
          if (error.status === 401) {
            this._userStore.logout();
            this._router.navigate(['/auth/login']);
          }
        }
      })
    }, delay);
  }

}
