export type PresentationFileType = 'pdf' | 'ppt' | 'pptx' | 'key' | 'doc' | 'docx';

export type Subject =
  | 'Computer Science'
  | 'Mathematics'
  | 'Physics'
  | 'Biology'
  | 'Chemistry'
  | 'Engineering'
  | 'Literature'
  | 'History'
  | 'Business'
  | 'Other';

export interface Presentation {
  id: string;
  title: string;
  fileName: string;
  fileType: PresentationFileType;
  subject: Subject;
  uploadDate: string; // ISO date string
  sizeKB: number;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  university: string;
  avatarInitials: string;
}
