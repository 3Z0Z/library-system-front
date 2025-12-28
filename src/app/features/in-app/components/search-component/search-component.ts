import { Component, inject, OnInit, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-search-component',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './search-component.html',
})
export class SearchComponent implements OnInit {

  private readonly fb = inject(FormBuilder);

  public searchForm = this.fb.group({
    searchTerm: ['']
  });

  public searchTerm = output<string>();

  ngOnInit(): void {
    this.searchForm.controls.searchTerm.valueChanges.pipe(
      debounceTime(1500),
      distinctUntilChanged()
    ).subscribe(value => {
      this.searchTerm.emit(value!);
    });
  }

}
