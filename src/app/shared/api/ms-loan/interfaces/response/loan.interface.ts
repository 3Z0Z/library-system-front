import { LoanStatus } from "../common/loan-status.enum";

export interface LoanDTO {
  id: number;
  user_id: number;
  username: string;
  book_id: number;
  book_title: string;
  loan_date: Date;
  due_date: Date;
  return_date: Date | null;
  status: LoanStatus
}