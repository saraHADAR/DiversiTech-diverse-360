
export interface Course {
  id: string;
  title: string;
  description?: string;  
  videoUrl: string;
  uploadedAt: Date;
  isActive: boolean;
  subject: string;
  lecturer: string;
}
export interface OPTIONS {
  status: "ALL" | "SEARCH";
}

export type NewCourse = Omit<Course, 'id'>;

