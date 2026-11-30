
import { Presentation, Subject, User } from '@/types';

export const sampleUser: User = {
  id: 'u-001',
  fullName: 'Alex Morgan',
  email: 'alex.morgan@university.edu',
  university: 'State University',
  avatarInitials: 'AM',
};

export const samplePresentations: Presentation[] = [
  {
    id: 'p-001',
    title: 'Intro to Neural Networks',
    fileName: 'neural-networks-intro.pdf',
    fileType: 'pdf',
    subject: 'Computer Science',
    filePath: 'sample/neural-networks-intro.pdf',
    createdAt: '2026-11-24T00:00:00.000Z',
  },
  {
    id: 'p-002',
    title: 'Linear Algebra Foundations',
    fileName: 'linear-algebra.pptx',
    fileType: 'pptx',
    subject: 'Mathematics',
    filePath: 'sample/linear-algebra.pptx',
    createdAt: '2026-11-21T00:00:00.000Z',
  },
  {
    id: 'p-003',
    title: 'Quantum Mechanics Overview',
    fileName: 'quantum-mech.ppt',
    fileType: 'ppt',
    subject: 'Physics',
    filePath: 'sample/quantum-mech.ppt',
    createdAt: '2026-11-18T00:00:00.000Z',
  },
  {
    id: 'p-004',
    title: 'Cell Biology & Mitosis',
    fileName: 'cell-biology.pdf',
    fileType: 'pdf',
    subject: 'Biology',
    filePath: 'sample/cell-biology.pdf',
    createdAt: '2026-11-15T00:00:00.000Z',
  },
  {
    id: 'p-005',
    title: 'Organic Reactions Summary',
    fileName: 'organic-reactions.docx',
    fileType: 'docx',
    subject: 'Chemistry',
    filePath: 'sample/organic-reactions.docx',
    createdAt: '2026-11-10T00:00:00.000Z',
  },
  {
    id: 'p-006',
    title: 'Structural Engineering Basics',
    fileName: 'structural-eng.pptx',
    fileType: 'pptx',
    subject: 'Engineering',
    filePath: 'sample/structural-eng.pptx',
    createdAt: '2026-11-06T00:00:00.000Z',
  },
  {
    id: 'p-007',
    title: 'Shakespearean Tragedy',
    fileName: 'shakespeare.pdf',
    fileType: 'pdf',
    subject: 'Literature',
    filePath: 'sample/shakespeare.pdf',
    createdAt: '2026-10-28T00:00:00.000Z',
  },
  {
    id: 'p-008',
    title: 'The Industrial Revolution',
    fileName: 'industrial-rev.ppt',
    fileType: 'ppt',
    subject: 'History',
    filePath: 'sample/industrial-rev.ppt',
    createdAt: '2026-10-22T00:00:00.000Z',
  },
];

export const subjects: Subject[] = [
  'Computer Science',
  'Mathematics',
  'Physics',
  'Biology',
  'Chemistry',
  'Engineering',
  'Literature',
  'History',
  'Business',
  'Other',
];
