export interface CourseVideo {
  title: string;          // כותרת הווידאו
  description: string;    // תיאור הווידאו
  videoUrl: string;       // ה-URL לצפייה
  videoPath?: string;     // הנתיב המדויק בתוך ה-Bucket
  duration: number;       // משך הווידאו בשניות
  isRequired: boolean;    // האם חובה לצפייה
}

export interface Course {
  id: string;
  title: string;               // שם הקורס
  description: string;         // תיאור הקורס
  uploadedAt: Date;            // תאריך העלאה
  isActive: boolean;           // האם הקורס פעיל
  subject: string;             // נושא הקורס (כגון Frontend)
  lecturer: string;            // המרצה
  videos: CourseVideo[];       // רשימת סרטונים לקורס
}

export interface OPTIONS {
  status: "ALL" | "SEARCH";
}

export type NewCourse = Omit<Course, 'id'>;

