import { BookCategory } from "../common/book-category.enum";

export interface UpdateBookDTO {
  title: string;
  description: string;
  editorial: string;
  categories: BookCategory[];
  quantity: number;
  active: boolean;
}