import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-text-input',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './text-input.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextInputComponent),
      multi: true,
    }
  ]
})
export class TextInputComponent implements ControlValueAccessor {

  @Input({ required: true }) public formControl!: FormControl<string | number | null>;
  @Input({ required: true }) public elementId!: string;
  @Input({ required: true }) public type: string = 'text';
  @Input({ required: true }) public placeholder: string = '';
  @Input({ required: true }) public errorMessages: Record<string, string> = {};

  @Input({ required: false }) public label?: string;
  @Input({ required: false }) public required: boolean = false;
  @Input({ required: false }) public maxLength?: number;
  @Input({ required: false }) public minLength?: number;

  public value: string | number | null = '';

  public onChange = (_: any) => {};

  public onTouched = () => {};

  public writeValue(value: any): void {
    this.value = value;
  }

  public registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  public handleInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.value = value;
    this.onChange(value);
  }

  get errorKeys(): string[] {
    return this.formControl.errors ? Object.keys(this.formControl.errors) : [];
  }

  get firstErrorKey(): string | number {
    const errors = this.formControl.errors;
    return errors ? Object.keys(errors)[0] : 0;
  }

}
