export interface CourseVideo {
  id: string;               // מזהה ייחודי של הסרטון (UUID)
  course_id: string;         // מזהה הקורס שהסרטון שייך אליו (UUID)
  title: string;            // כותרת הסרטון
  description: string;      // תיאור הסרטון
  video_url: string;         // כתובת URL של הסרטון
  video_path?: string;       // נתיב בקובץ (ב-Bucket) - אופציונלי
  duration: number;         // משך הסרטון בשניות
  order_in_course: number;    // מספר הסרטון בתוך הקורס (1,2,3...)
}

export interface Course {
  id: string;             // מזהה ייחודי של הקורס (UUID)
  title: string;          // שם הקורס
  description?: string;   // תיאור הקורס (אופציונלי)
  uploadedAt: Date;       // תאריך העלאה
  isActive: boolean;      // האם הקורס פעיל
  subject: string;        // נושא הקורס (למשל: Frontend)
  lecturer: string;       // שם המרצה
  videoUrl?: string;      // ה-URL לצפייה, מחושב בשרת ומגיע ללקוח (אופציונלי)
  videoPath?: string;     // הנתיב ב-Supabase Storage, אופציונלי
}

export interface OPTIONS {
  status: "ALL" | "SEARCH";
}

export type NewCourse = Omit<Course, 'id'>;

