export interface Course {
  id: string;
  title: string;
  description?: string;
  videoPath?: string;  // הנתיב ב-Supabase Storage, אופציונלי כי לא כל קורס חייב וידאו
  videoUrl: string;    // ה-URL לצפייה, מחושב בשרת ומגיע ללקוח
  uploadedAt: Date;
  isActive: boolean;
  subject: string;
  lecturer: string;
}
export interface OPTIONS {
  status: "ALL" | "SEARCH";
}

export type NewCourse = Omit<Course, 'id'>;

