import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination-component.html',
})
export class PaginationComponent {

  public pageNumber = input<number>();
  public totalPages = input<number>();
  public first = input<boolean>();
  public last = input<boolean>();

  public changePage = output<number>();

  public changePageEvent(num: number): void {
    this.changePage.emit(this.pageNumber()! + num);
  }

}
