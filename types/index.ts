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
  filePath: string;
  createdAt: string; // ISO timestamp
}

export interface Profile {
  id: string;
  fullName: string;
  email: string;
  university: string | null;
  avatarInitials: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  university: string;
  avatarInitials: string;
}
