import { Component, effect, inject, input, output } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

import { UpdateUserDTO, UserDetailsDTO } from '@api/ms-user/interfaces';
import { TextInputComponent } from "@shared/components/text-input/text-input";

@Component({
  selector: 'app-user-form-component',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TextInputComponent
  ],
  templateUrl: './user-form-component.html',
})
export class UserFormComponent {

  private readonly fb = inject(FormBuilder);
  public userData = input<UserDetailsDTO>();
  public userDataOutput = output<UpdateUserDTO>();

  constructor () {
    effect(() => {
      const u = this.userData();
      if (u) {
        this.userForm.patchValue({
          username: u.username,
          email: u.email,
          phoneNumber: u.phone_number
        });
      }
    });
  }

  public userForm = this.fb.group({
    username: ['', [Validators.required, Validators.pattern(String.raw`^[a-zA-Z ]{2,20}$`)]],
    email: ['', [Validators.required, Validators.pattern(String.raw`^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$`)]],
    phoneNumber: ['', [Validators.required, this.validatePhoneNumber.bind(this)]]
  });

  public onSubmit(): void {
    if (this.userForm.invalid) {
      return this.userForm.markAllAsTouched();
    }
    const form = this.userForm.getRawValue();
    const user: UpdateUserDTO = { 
      username: form.username!,
      email: form.email!,
      phone_number: form.phoneNumber!
    };
    this.userDataOutput.emit(user);
  }

  private validatePhoneNumber(control: AbstractControl): ValidationErrors | null {
    if (!/^[0-9]{10}$/.test(control.value)) {
      return { invalidPhoneNumber: true };
    }
    return null;
  }

}
