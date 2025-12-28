import { Component, input } from '@angular/core';

import { BookDTO } from '@api/ms-book/interfaces';

@Component({
  selector: 'app-book-component',
  standalone: true,
  imports: [],
  templateUrl: './book-card-component.html',
})
export class BookComponent {

  public book = input<BookDTO>();

}
