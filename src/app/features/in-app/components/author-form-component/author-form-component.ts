import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { AuthorDTO } from '@api/ms-author/interfaces';

import { TextInputComponent } from "@shared/components/text-input/text-input";
import { TextAreaInput } from "@shared/components/text-area-input/text-area-input";

@Component({
  selector: 'app-author-form-component',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TextInputComponent,
    TextAreaInput
  ],
  templateUrl: './author-form-component.html',
})
export class AuthorFormComponent {

  private readonly fb = inject(FormBuilder);

  public buttonText = input<string>();
  public author = input<AuthorDTO | null>(null);
  public authorOutput = output<AuthorDTO>();

  constructor() {
    effect(() => {
      const a = this.author();
      if (a) {
        this.authorForm.patchValue({
          authorName: a.author_name,
          authorBibliography: a.biography
        });
      }
    });
  }

  public authorForm = this.fb.group({
    authorName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80), Validators.pattern(/^[A-Za-zÀ-ÖØ-öø-ÿ.'\- ]{2,80}$/)]],
    authorBibliography: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(250)]]
  });

  public onSubmit(): void {
    if (this.authorForm.invalid) {
      return this.authorForm.markAllAsTouched();
    }
    const form = this.authorForm.getRawValue();
    const author: AuthorDTO = {
      id: 0,
      author_name: form.authorName!,
      biography: form.authorBibliography!
    };
    this.authorOutput.emit(author);
  }

}
