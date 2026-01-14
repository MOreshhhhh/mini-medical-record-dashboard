export type Gender = "male" | "female";

export interface User {
  id: string;
  fullName: string;
  email: string;
  gender: Gender;
  phoneNumber: string;
  profileImageUrl?: string;
}
