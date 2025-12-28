import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthenticationService } from '@api/ms-authorization/services/authentication-service';
import { RegisterDTO } from '@api/ms-authorization/interfaces';

import { PasswordInputComponent } from '@shared/components/password-input/password-input.component';
import { TextInputComponent } from '@shared/components/text-input/text-input';
import { SwalService } from '@shared/services/swal';
import Encryption from '@shared/security/Encryption';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TextInputComponent,
    PasswordInputComponent
  ],
  templateUrl: './register-page.html',
})
export default class RegisterPage {

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly swalService = inject(SwalService);
  private readonly authenticationService = inject(AuthenticationService);

  public registerForm = this.fb.group({
    username: ['', [Validators.required, Validators.pattern(String.raw`^[a-zA-Z ]{2,20}$`)]],
    email: ['', [Validators.required, Validators.pattern(String.raw`^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$`)]],
    phoneNumber: ['', [Validators.required, this.validatePhoneNumber.bind(this)]],
    password: ['', [Validators.required, Validators.pattern(String.raw`^(?=.*\d)(?=.*[-_*?!@/().#=])[A-Za-z\d-_*?!@/().#=]{10,20}$`)]],
    confirmPassword: ['', [Validators.required, this.validatePassword.bind(this)]]
  });

  public onSubmit(): void {
    if (this.registerForm.invalid) {
      return this.registerForm.markAllAsTouched();
    }
    const formValues = this.registerForm.getRawValue();
    const encryptedPassword = Encryption.encryptPassword(formValues.password!);
    const request: RegisterDTO = {
      username: formValues.username!,
      email: formValues.email!,
      phone_number: formValues.phoneNumber!,
      password: encryptedPassword
    };
    this.authenticationService.register(request).subscribe({
      next: () => {
        this.router.navigate(['auth/login']);
        this.swalService.showSuccessToast('Cuenta creada');
      },
      error: (error: HttpErrorResponse) => {
        this.swalService.showErrorToast(error.error.error);
      }
    });
  }

  private validatePhoneNumber(control: AbstractControl): ValidationErrors | null {
    if (!/^[0-9]{10}$/.test(control.value)) {
      return { invalidPhoneNumber: true };
    }
    return null;
  }

  private validatePassword(control: AbstractControl): ValidationErrors | null {
    const parentForm = control.parent as FormGroup;
    if (!parentForm) {
      return null;
    }
    const password = parentForm.controls['password'].value;
    if (control.value !== password) {
      return { passwordNotMatch: true };
    }
    return null;
  }

}
