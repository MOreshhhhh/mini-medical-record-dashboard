import { User } from "../types/user";
import { MedicalFile } from "../types/medical-file";

let users: User[] = [];
let files: MedicalFile[] = [];

export const mockDb = {
  users,
  files,
};
