export type UploadType = 'exam' | 'memoir' | 'portfolio';

export interface StudentLink {
  type: string;
  typeLabel: string;
  url: string;
}
