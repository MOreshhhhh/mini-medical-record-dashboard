export type MedicalFileType =
  | "lab_report"
  | "prescription"
  | "x_ray"
  | "blood_report"
  | "mri_scan"
  | "ct_scan";

export interface MedicalFile {
  id: string;
  userId: string;
  fileName: string;
  fileType: MedicalFileType;
  fileUrl: string;
  uploadedAt: string; // ISO string
}
