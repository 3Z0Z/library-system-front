import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { AuthenticationService } from '@api/ms-authorization/services/authentication-service';

import { SwalService } from '@shared/services/swal';
import { UserStore } from '@shared/services/user-store';

@Component({
  selector: 'app-navbar-component',
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './navbar-component.html',
})
export class NavbarComponent {

  public readonly userStore = inject(UserStore);

  private readonly router = inject(Router);
  private readonly authenticationService = inject(AuthenticationService);
  private readonly swalService = inject(SwalService);

  public async logOut(): Promise<void> {
    const result =  await this.swalService.showConfirmationPopup('¿Estás seguro de cerrar sesión?', 'Si, salir');
    if (!result) return;
    this.authenticationService.logout().subscribe({
      next: () => {
        this.router.navigate(['/auth/login']);
        this.swalService.showSuccessToast('Sesión cerrada correctamente');
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorPopup(error.error.error ?? 'Hubo un error');
      }
    });
  }

}
