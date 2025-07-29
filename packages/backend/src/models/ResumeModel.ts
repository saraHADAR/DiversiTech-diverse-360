export interface Resume {
  id: string;            // מזהה ייחודי לקובץ (UUID)
  job_id: string;        // מזהה המשרה שהקובץ שייך אליה
  file_path: string;     // נתיב הקובץ ב-Supabase Storage
  uploaded_at: string;   // תאריך ההעלאה
  user_name: string;     // שם המשתמש שהעלה את קורות החיים
  user_email: string;    // אימייל המשתמש שהעלה את קורות החיים
}