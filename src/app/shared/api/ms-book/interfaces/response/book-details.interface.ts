import { BookCategory } from "../common/book-category.enum";

export interface BookDetailsDTO {
  id: number;
  title: string;
  description: string;
  editorial: string;
  author_id: number;
  author_name: string;
  categories: BookCategory[];
  quantity: number;
  available: number;
  is_active: boolean;
}