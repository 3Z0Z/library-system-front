import { Component, effect, inject, input, output } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { BookCategory, BookDetailsDTO } from '@api/ms-book/interfaces';

import { UserStore } from '@shared/services/user-store';
import { TextInputComponent } from "@shared/components/text-input/text-input";
import { TextAreaInput } from "@shared/components/text-area-input/text-area-input";

@Component({
  selector: 'app-book-form-component',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    TextInputComponent,
    TextAreaInput
  ],
  templateUrl: './book-form-component.html',
})
export class BookFormComponent {

  private readonly fb = inject(FormBuilder);

  public readonly userStore = inject(UserStore);

  public buttonText = input<string>();
  public book = input<BookDetailsDTO | null>(null);
  public authorId = input<number>();
  public outputBook = output<BookDetailsDTO>();

  public bookForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(150), Validators.pattern(/^[A-Za-z0-9ÁÉÍÓÚáéíóúñÑ!¡?¿.,:;()'"\-\\s ]+$/)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(250)]],
    authorId: [0, [Validators.required]],
    editorial: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(45), Validators.pattern(/^[A-Za-zÁÉÍÓÚáéíóúñÑ&\s]+$/)]],
    categories: this.fb.array<boolean[]>([]),
    quantity: [0, [Validators.required, Validators.min(0)]],
    active: [true, [Validators.required]]
  });

  public categories: BookCategory[] = Object.values(BookCategory);

  constructor() {
    const categoriesControls = this.categories.map(() => this.fb.control(false));
    this.bookForm.setControl('categories', this.fb.array(categoriesControls));
    effect(() => {
      const b = this.book();
      if (b) {
        this.bookForm.patchValue({
          title: b.title,
          description: b.description,
          authorId: b.author_id,
          editorial: b.editorial,
          quantity: b.quantity,
          active: b.is_active
        });
        const categoriesArray = this.bookForm.get('categories') as FormArray;
        this.categories.forEach((cat, idx) => {
          categoriesArray.at(idx).setValue(b.categories.includes(cat));
        });
      }
    });
  }

  public onSubmit(): void {
    const form = this.bookForm.getRawValue();
    const categoriesSelected = (form.categories as boolean[])
      .map((checked, i) => checked ? this.categories[i] : null)
      .filter((c): c is BookCategory => c !== null);
    const book: BookDetailsDTO = {
      id: this.book()?.id ?? 0,
      title: form.title!,
      description: form.description!,
      author_id: this.authorId()!,
      author_name: '',
      editorial: form.editorial!,
      categories: categoriesSelected,
      quantity: form.quantity!,
      available: 0,
      is_active: form.active!,
    }
    this.outputBook.emit(book);
  }

}
