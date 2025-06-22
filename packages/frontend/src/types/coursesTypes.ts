<<<<<<< HEAD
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
=======
export interface CourseVideo {
  id: string;               // מזהה ייחודי של הסרטון (UUID)
  courseId: string;         // מזהה הקורס שהסרטון שייך אליו (UUID)
  title: string;            // כותרת הסרטון
  description: string;      // תיאור הסרטון
  videoUrl: string;         // כתובת URL של הסרטון
  videoPath?: string;       // נתיב בקובץ (ב-Bucket) - אופציונלי
  duration: number;         // משך הסרטון בשניות
  orderInCourse: number;    // מספר הסרטון בתוך הקורס (1,2,3...)
}


export interface Course {
  id: string;             // מזהה ייחודי של הקורס (UUID)
  title: string;          // שם הקורס
  description: string;    // תיאור הקורס
  uploadedAt: Date;       // תאריך העלאה
  isActive: boolean;      // האם הקורס פעיל
  subject: string;        // נושא הקורס (למשל: Frontend)
  lecturer: string;       // שם המרצה
}

>>>>>>> 6ceccbf4460639f9264a910f533c657d77836a8d
export interface OPTIONS {
  status: "ALL" | "SEARCH";
}

export type NewCourse = Omit<Course, 'id'>;

