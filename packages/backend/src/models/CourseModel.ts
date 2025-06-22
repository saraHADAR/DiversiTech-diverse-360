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
}
