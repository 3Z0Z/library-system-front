import { BookCategory } from "../common/book-category.enum";

export interface CreateBookDTO {
  title: string;
  description: string;
  author_id: number;
  editorial: string;
  categories: BookCategory[];
  quantity: number
}