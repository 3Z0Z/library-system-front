import { Component, input } from '@angular/core';

import { UserDTO } from '@api/ms-user/interfaces';

@Component({
  selector: 'app-user-card-component',
  standalone: true,
  imports: [],
  templateUrl: './user-card-component.html',
})
export class UserCardComponent {

  public user = input<UserDTO>();

}
