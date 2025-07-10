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
    id: string; // מזהה ייחודי לקובץ (UUID)
    job_id: string; // מזהה המשרה שהקובץ שייך אליה
    file_path: string; // נתיב הקובץ ב-Supabase Storage
    uploaded_at: string; // תאריך ההעלאה
    // --- שדות חדשים שצריך להוסיף ---
    skills?: string[]; // רשימת כישורים שחולצו (ARRAY_text ב-Supabase)
    experience_years?: number | null; // שנות ניסיון (integer ב-Supabase)
    suggested_jobs?: SuggestedJob[]; // רשימת משרות מומלצות (jsonb ב-Supabase)
    embedding?: number[]; // ייצוג וקטורי (vector ב-Supabase) - אם את משתמשת בו
    user_id?: string; // מזהה משתמש (UUID ב-Supabase)
    file_name?: string; // שם הקובץ המקורי (text ב-Supabase)
    wants_email?: boolean; // העדפה לקבלת מיילים (boolean ב-Supabase)
}
