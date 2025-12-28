import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthenticationService } from '@api/ms-authorization/services/authentication-service';
import { LoginDTO } from '@api/ms-authorization/interfaces';

import { TextInputComponent } from "@shared/components/text-input/text-input";
import { PasswordInputComponent } from "@shared/components/password-input/password-input.component";
import { SwalService } from '@shared/services/swal';
import Encryption from '@shared/security/Encryption';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TextInputComponent,
    PasswordInputComponent
  ],
  templateUrl: './login-page.html',
})
export default class LoginPage {

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly swalService = inject(SwalService);
  private readonly authenticationService = inject(AuthenticationService);

  public loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  public onSubmit(): void {
    if (this.loginForm.invalid) {
      return this.loginForm.markAllAsTouched();
    }
    const { username, password } = this.loginForm.getRawValue();
    const encryptedPassword = Encryption.encryptPassword(password!);
    const request: LoginDTO = {
      username: username!,
      password: encryptedPassword
    }
    this.authenticationService.login(request).subscribe({
      next: () => {
        this.router.navigate(['/home']);
        this.swalService.showSuccessToast('Sesión iniciada');
      },
      error: () => {
        this.swalService.showErrorToast('Credenciales incorrectas, intenta nuevamente.');
      }
    })
  }

}
