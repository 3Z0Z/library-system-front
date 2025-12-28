import { UserRole } from "../common/user-role.enum";

export interface UserDetailsDTO {
  id: number;
  username: string;
  email: string;
  phone_number: string
  role: UserRole;
  is_active: boolean;
  created_at: Date;
}