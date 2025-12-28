import { Component, input } from '@angular/core';

import { AuthorDTO } from '@api/ms-author/interfaces';

@Component({
  selector: 'app-author-card-component',
  standalone: true,
  imports: [],
  templateUrl: './author-card-component.html',
})
export class AuthorCardComponent {

  public author = input<AuthorDTO>();

}
