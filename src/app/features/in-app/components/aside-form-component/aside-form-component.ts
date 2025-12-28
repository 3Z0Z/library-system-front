import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-aside-form-component',
  standalone: true,
  imports: [],
  templateUrl: './aside-form-component.html',
})
export class AsideFormComponent {

  public show = input<boolean>();
  public closeEvent = output<boolean>();

}
