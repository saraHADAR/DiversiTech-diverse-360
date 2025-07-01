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
  id: string;
  title: string;
  description: string;
  videoUrl: string;   // ה-URL לצפייה בווידאו (ציבורי)
  videoPath?: string; // הנתיב המדויק בתוך ה-Bucket (לניהול מחיקה/עדכון)
  uploadedAt: Date;
  isActive: boolean;
  subject: string;
  lecturer: string;
  imageUrl: string
}