<<<<<<< HEAD
<<<<<<< Updated upstream
export interface Resume {
  id: string;            // מזהה ייחודי לקובץ (UUID)
  job_id: string;        // מזהה המשרה שהקובץ שייך אליה
  file_path: string;     // נתיב הקובץ ב-Supabase Storage
  uploaded_at: string;   // תאריך ההעלאה 
=======
=======
>>>>>>> 12668668d2b33dec326c35114716659e842eb072
export interface SuggestedJob {
    id: string;
    title: string;
    company: string;
    location: string;
    description: string;
    requirements: string;
    skills_required: string[];
    experience_level: 'Junior' | 'Mid-level' | 'Senior' | 'Any';
    link: string;
}

export interface Resume {
    id: string; 
    job_id: string; 
    file_path: string; 
    uploaded_at: string; 
    skills?: string[];
    experience_years?: number | null;
    suggested_jobs?: SuggestedJob[];
    embedding?: number[]; 
    user_id?: string;
    file_name?: string;
    wants_email?: boolean; 
<<<<<<< HEAD
>>>>>>> Stashed changes
=======
>>>>>>> 12668668d2b33dec326c35114716659e842eb072
}
