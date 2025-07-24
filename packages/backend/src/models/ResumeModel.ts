export interface Resume {
  id: string;            // מזהה ייחודי לקובץ (UUID)
  job_id: string;        // מזהה המשרה שהקובץ שייך אליה
  file_path: string;     // נתיב הקובץ ב-Supabase Storage
  uploaded_at: string;   // תאריך ההעלאה 
  embedding?: number[]; // <-- חדש

}
